import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const mdPath = path.join(rootDir, "resume", "resume.md");
const cssPath = path.join(rootDir, "resume", "resume.css");
const outPdfPath = path.join(rootDir, "public", "lei-matthew-resume.pdf");

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx !== -1) {
      meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    }
  }
  return { meta, body: match[2] };
}

function renderInline(text) {
  let out = text
    .replace(/&/g, "&amp;")
    .replace(/<(?!\/?small>)/g, "&lt;");

  out = out.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return out;
}

function markdownToHtml(md, { wrapSidebarSections = false } = {}) {
  const lines = md.trim().split(/\r?\n/);
  const html = [];
  let inList = false;
  let inSideCard = false;
  let currentSection = "";
  let paraBuffer = [];

  function flushPara() {
    if (paraBuffer.length === 0) return;
    html.push(`<p>${paraBuffer.map(renderInline).join("<br />")}</p>`);
    paraBuffer = [];
  }

  function closeList() {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  }

  function closeSideCard() {
    if (inSideCard) {
      html.push("</div>");
      inSideCard = false;
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushPara();
      closeList();
      continue;
    }

    if (line.startsWith("### ")) {
      flushPara();
      closeList();
      html.push(`<h3>${renderInline(line.slice(4))}</h3>`);
      continue;
    }

    if (line.startsWith("## ")) {
      flushPara();
      closeList();
      closeSideCard();
      currentSection = line.slice(3).trim().toUpperCase();
      html.push(`<h2>${renderInline(line.slice(3))}</h2>`);
      if (wrapSidebarSections && currentSection !== "SKILLS") {
        html.push('<div class="side-card">');
        inSideCard = true;
      }
      continue;
    }

    if (line.startsWith("- ")) {
      flushPara();
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${renderInline(line.slice(2))}</li>`);
      continue;
    }

    if (line.startsWith("<small>") && line.endsWith("</small>")) {
      flushPara();
      closeList();
      html.push(line);
      continue;
    }

    closeList();
    paraBuffer.push(line);
  }

  flushPara();
  closeList();
  closeSideCard();
  return html.join("\n");
}

function findChromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
  ].filter(Boolean);

  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error(
    "Could not find Chrome/Chromium binary. Set CHROME_PATH to render PDF."
  );
}

const rawMd = fs.readFileSync(mdPath, "utf8");
const css = fs.readFileSync(cssPath, "utf8");
const { meta, body } = parseFrontmatter(rawMd);

const [mainMd = "", sideMd = ""] = body.split(/<!--\s*sidebar\s*-->/i);

let avatarDataUri = "";
if (meta.avatar) {
  const avatarFull = path.resolve(rootDir, meta.avatar);
  if (fs.existsSync(avatarFull)) {
    const ext = path.extname(avatarFull).slice(1).toLowerCase() || "png";
    const mime = ext === "jpg" ? "jpeg" : ext;
    const b64 = fs.readFileSync(avatarFull).toString("base64");
    avatarDataUri = `data:image/${mime};base64,${b64}`;
  }
}

const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${meta.name || "Resume"}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=VT323&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body>
  <div class="resume-page">
    <main class="main-col">
      <header class="resume-header">
        <h1>${meta.name || "MATTHEW LEI"}</h1>
        <div class="subtitle">${meta.subtitle || ""}</div>
      </header>
      ${markdownToHtml(mainMd)}
    </main>
    <aside class="side-col">
      ${
        avatarDataUri
          ? `<div class="avatar-wrap"><div class="avatar-polaroid"><img src="${avatarDataUri}" alt="${meta.name || "Avatar"}" /></div></div>`
          : ""
      }
      ${markdownToHtml(sideMd, { wrapSidebarSections: true })}
      <div class="side-footer">
        <span>★ matthewlei.com</span>
        <svg width="24" height="15" viewBox="0 0 60 40" fill="none" aria-hidden="true">
          <path d="M10 32 C12 24, 42 24, 48 30 C52 34, 46 36, 10 36 Z" fill="#fff275" stroke="#003038" stroke-width="3.2"/>
          <circle cx="24" cy="20" r="12" fill="#00a5be" stroke="#003038" stroke-width="3.2"/>
          <path d="M24 20 C24 16, 29 16, 29 20 C29 24, 20 25, 20 19" stroke="#e5ffde" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M46 26 L51 15 M42 25 L44 14" stroke="#003038" stroke-width="2.8" stroke-linecap="round"/>
        </svg>
      </div>
    </aside>
  </div>
</body>
</html>
`;

const tmpHtml = path.join(os.tmpdir(), "matthewlei-resume-build.html");
fs.writeFileSync(tmpHtml, htmlDoc, "utf8");

const chrome = findChromeBinary();
execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-pdf-header-footer",
    `--print-to-pdf=${outPdfPath}`,
    `file://${tmpHtml}`,
  ],
  { stdio: "pipe" }
);

fs.unlinkSync(tmpHtml);

const legacyCopy = path.join(rootDir, "public", "images", "lei-matthew-resume.pdf");
if (fs.existsSync(legacyCopy)) {
  fs.copyFileSync(outPdfPath, legacyCopy);
}

const kb = (fs.statSync(outPdfPath).size / 1024).toFixed(1);
console.log(`Built ${path.relative(rootDir, outPdfPath)} (${kb} KB) from resume/resume.md`);
