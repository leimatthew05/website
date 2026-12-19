import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const mdPath = path.join(rootDir, "resume", "resume.md");
const cssPath = path.join(rootDir, "resume", "resume.css");
const outSvgPath = path.join(rootDir, "resume", "lei-matthew-resume-editable.svg");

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
  throw new Error("Could not find Chrome/Chromium binary.");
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
    avatarDataUri = `data:image/${mime};base64,${fs.readFileSync(avatarFull).toString("base64")}`;
  }
}

let snailDataUri = "";
const snailFull = path.join(rootDir, "public", "images", "snail.png");
if (fs.existsSync(snailFull)) {
  snailDataUri = `data:image/png;base64,${fs.readFileSync(snailFull).toString("base64")}`;
}

// Measure script that runs inside headless Chrome after Google Fonts finish loading
const measureScript = `
(async () => {
  try { await document.fonts.ready; } catch {}

  function round(n) { return Math.round(n * 100) / 100; }
  function box(el) {
    const r = el.getBoundingClientRect();
    return { x: round(r.left), y: round(r.top), w: round(r.width), h: round(r.height) };
  }

  // Extract visual text runs with exact line wrapping & styling
  function extractTextRuns(el) {
    const runs = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      const cs = getComputedStyle(parent);
      const raw = node.nodeValue || "";
      if (!raw.trim() && raw !== " ") continue;

      const fontFamily = cs.fontFamily.includes("VT323") ? "VT323" : "Space Grotesk";
      const fontSize = round(parseFloat(cs.fontSize));
      const fontWeight = cs.fontWeight;
      const fontStyle = cs.fontStyle;
      const color = cs.color;
      const underline = cs.textDecorationLine.includes("underline");
      const letterSpacing = cs.letterSpacing === "normal" ? 0 : round(parseFloat(cs.letterSpacing));

      // Split into visual lines using Range per character
      let lineStart = 0;
      let prevTop = null;
      let lineRect = null;
      const range = document.createRange();

      function pushLine(startIdx, endIdx, rect) {
        const text = raw.slice(startIdx, endIdx);
        if (!text || !rect || rect.width === 0) return;
        runs.push({
          text,
          x: round(rect.left),
          y: round(rect.top),
          w: round(rect.width),
          h: round(rect.height),
          fontFamily,
          fontSize,
          fontWeight,
          fontStyle,
          color,
          underline,
          letterSpacing,
        });
      }

      for (let i = 0; i < raw.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const cr = range.getBoundingClientRect();
        if (cr.width === 0 && cr.height === 0) continue;
        if (prevTop === null) {
          prevTop = cr.top;
          lineStart = i;
          lineRect = { left: cr.left, top: cr.top, right: cr.right, bottom: cr.bottom };
        } else if (Math.abs(cr.top - prevTop) > 4) {
          pushLine(lineStart, i, {
            left: lineRect.left,
            top: lineRect.top,
            width: lineRect.right - lineRect.left,
            height: lineRect.bottom - lineRect.top,
          });
          prevTop = cr.top;
          lineStart = i;
          lineRect = { left: cr.left, top: cr.top, right: cr.right, bottom: cr.bottom };
        } else {
          lineRect.left = Math.min(lineRect.left, cr.left);
          lineRect.top = Math.min(lineRect.top, cr.top);
          lineRect.right = Math.max(lineRect.right, cr.right);
          lineRect.bottom = Math.max(lineRect.bottom, cr.bottom);
        }
      }
      if (lineRect) {
        pushLine(lineStart, raw.length, {
          left: lineRect.left,
          top: lineRect.top,
          width: lineRect.right - lineRect.left,
          height: lineRect.bottom - lineRect.top,
        });
      }
    }

    // Group runs by visual line (within 4px Y)
    runs.sort((a, b) => (Math.abs(a.y - b.y) > 4 ? a.y - b.y : a.x - b.x));
    const lines = [];
    for (const run of runs) {
      const last = lines[lines.length - 1];
      if (last && Math.abs(last.y - run.y) <= 4) {
        last.runs.push(run);
        last.h = Math.max(last.h, run.h);
      } else {
        lines.push({ x: run.x, y: run.y, h: run.h, runs: [run] });
      }
    }
    // Trim leading/trailing whitespace on each visual line
    for (const line of lines) {
      while (line.runs.length && !line.runs[0].text.trim()) {
        line.runs.shift();
        if (line.runs.length) line.x = line.runs[0].x;
      }
      while (line.runs.length && !line.runs[line.runs.length - 1].text.trim()) {
        line.runs.pop();
      }
      if (line.runs.length) {
        line.runs[0].text = line.runs[0].text.replace(/^\\s+/, "");
        const lastRun = line.runs[line.runs.length - 1];
        lastRun.text = lastRun.text.replace(/\\s+$/, "");
      }
    }
    return lines.filter((l) => l.runs.length > 0);
  }

  const page = document.querySelector(".resume-page");
  const mainCol = document.querySelector(".main-col");
  const sideCol = document.querySelector(".side-col");
  const header = document.querySelector(".resume-header");
  const h1 = header.querySelector("h1");
  const subtitle = header.querySelector(".subtitle");

  // Temporarily clear rotation on subtitle & polaroid to measure true unrotated rect + center
  subtitle.style.transform = "none";
  const subtitleBox = box(subtitle);
  const subtitleLines = extractTextRuns(subtitle);
  subtitle.style.transform = "";

  const polaroid = document.querySelector(".avatar-polaroid");
  const polaroidImg = polaroid ? polaroid.querySelector("img") : null;
  let polaroidData = null;
  if (polaroid && polaroidImg) {
    polaroid.style.transform = "none";
    polaroidData = {
      frame: box(polaroid),
      img: box(polaroidImg),
      angle: 1.5,
    };
    polaroid.style.transform = "";
  }

  // Parse main column sections
  const mainSections = [];
  let curSec = null;
  let curEntry = null;
  for (const child of mainCol.children) {
    if (child.tagName === "HEADER") continue;
    if (child.tagName === "H2") {
      curSec = {
        title: child.textContent.trim(),
        badge: box(child),
        lines: extractTextRuns(child),
        entries: [],
      };
      mainSections.push(curSec);
      curEntry = null;
      continue;
    }
    if (!curSec) continue;
    if (child.tagName === "H3") {
      curEntry = {
        label: child.textContent.trim().split("|")[0].trim(),
        heading: { box: box(child), lines: extractTextRuns(child) },
        items: [],
      };
      curSec.entries.push(curEntry);
      continue;
    }
    if (!curEntry) continue;
    if (child.tagName === "SMALL") {
      curEntry.items.push({ type: "date", box: box(child), lines: extractTextRuns(child) });
    } else if (child.tagName === "P") {
      curEntry.items.push({ type: "para", box: box(child), lines: extractTextRuns(child) });
    } else if (child.tagName === "UL") {
      for (const li of child.querySelectorAll("li")) {
        curEntry.items.push({ type: "bullet", box: box(li), lines: extractTextRuns(li) });
      }
    }
  }

  // Parse sidebar sections
  const sideSections = [];
  let curSide = null;
  for (const child of sideCol.children) {
    if (child.classList.contains("avatar-wrap") || child.classList.contains("side-footer")) continue;
    if (child.tagName === "H2") {
      curSide = {
        title: child.textContent.trim(),
        badge: box(child),
        lines: extractTextRuns(child),
        card: null,
        paragraphs: [],
        pills: [],
      };
      sideSections.push(curSide);
      continue;
    }
    if (!curSide) continue;
    if (child.classList.contains("side-card")) {
      curSide.card = box(child);
      for (const p of child.querySelectorAll("p")) {
        curSide.paragraphs.push({ box: box(p), lines: extractTextRuns(p) });
      }
    } else if (child.tagName === "UL") {
      for (const li of child.querySelectorAll("li")) {
        curSide.pills.push({
          text: li.textContent.trim(),
          box: box(li),
          lines: extractTextRuns(li),
        });
      }
    }
  }

  const footer = document.querySelector(".side-footer");
  const footerSpan = footer ? footer.querySelector("span") : null;
  const footerSnail = footer ? footer.querySelector("img") : null;

  const payload = {
    page: box(page),
    mainCol: box(mainCol),
    sideCol: box(sideCol),
    header: {
      box: box(header),
      h1Box: box(h1),
      h1Lines: extractTextRuns(h1),
      subtitleBox,
      subtitleLines,
      subtitleAngle: -0.8,
    },
    polaroid: polaroidData,
    mainSections,
    sideSections,
    footer: {
      text: footerSpan ? { box: box(footerSpan), lines: extractTextRuns(footerSpan) } : null,
      snail: footerSnail ? box(footerSnail) : null,
    },
  };

  const out = document.createElement("script");
  out.id = "svg-layout-payload";
  out.type = "application/json";
  out.textContent = JSON.stringify(payload);
  document.body.appendChild(out);
})();
`;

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
        ${
          snailDataUri
            ? `<img src="${snailDataUri}" alt="Snail" style="height: 20px; width: auto; display: block;" />`
            : ""
        }
      </div>
    </aside>
  </div>
  <script>${measureScript}</script>
</body>
</html>`;

const tmpHtml = path.join(os.tmpdir(), "matthewlei-resume-measure.html");
fs.writeFileSync(tmpHtml, htmlDoc, "utf8");

const chrome = findChromeBinary();
const dumpedDom = execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--virtual-time-budget=6000",
    "--window-size=816,1056",
    "--dump-dom",
    `file://${tmpHtml}`,
  ],
  { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 }
);

fs.unlinkSync(tmpHtml);

const match = dumpedDom.match(
  /<script id="svg-layout-payload" type="application\/json">([\s\S]*?)<\/script>/
);
if (!match) {
  throw new Error("Failed to extract measured layout payload from headless Chrome.");
}

const layout = JSON.parse(match[1]);

// Helpers for clean SVG generation
const COLORS = {
  mint: "#E5FFDE",
  check: "#D4F7CB",
  teal: "#00A5BE",
  tealDark: "#007387",
  ink: "#003038",
  para: "#11434D",
  cream: "#FBFFF9",
  yellow: "#FFF275",
  white: "#FFFFFF",
};

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slug(str) {
  return String(str)
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function rgbToHex(rgb) {
  const m = String(rgb).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (!m) return COLORS.ink;
  const toHex = (n) => Number(n).toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(m[1])}${toHex(m[2])}${toHex(m[3])}`;
}

function baselineY(line) {
  const lead = line.runs[0];
  // Use measured glyph box height (line.h) for accurate vertical centering across fonts
  const ratio = lead.fontFamily === "VT323" ? 0.79 : 0.77;
  return (line.y + line.h * ratio).toFixed(2);
}

function renderLines(lines, { idPrefix = "", colorOverride = null, dx = 0, dy = 0 } = {}) {
  const out = [];
  lines.forEach((line, idx) => {
    const first = line.runs[0];
    const x = (line.x + dx).toFixed(2);
    const y = (Number(baselineY(line)) + dy).toFixed(2);
    const idAttr = idPrefix ? ` id="${esc(idPrefix)}${lines.length > 1 ? `_${idx + 1}` : ""}"` : "";

    if (line.runs.length === 1) {
      const r = first;
      const fill = colorOverride || rgbToHex(r.color);
      const weightAttr = r.fontWeight && r.fontWeight !== "400" ? ` font-weight="${r.fontWeight}"` : "";
      const styleAttr = r.fontStyle === "italic" ? ` font-style="italic"` : "";
      const decoAttr = r.underline ? ` text-decoration="underline"` : "";
      const lsAttr = r.letterSpacing ? ` letter-spacing="${r.letterSpacing}"` : "";
      out.push(
        `<text${idAttr} x="${x}" y="${y}" font-family="${esc(r.fontFamily)}" font-size="${r.fontSize}"${weightAttr}${styleAttr}${decoAttr}${lsAttr} fill="${fill}">${esc(r.text)}</text>`
      );
    } else {
      const tspans = line.runs
        .map((r) => {
          const fill = colorOverride || rgbToHex(r.color);
          const weightAttr = r.fontWeight && r.fontWeight !== "400" ? ` font-weight="${r.fontWeight}"` : "";
          const styleAttr = r.fontStyle === "italic" ? ` font-style="italic"` : "";
          const decoAttr = r.underline ? ` text-decoration="underline"` : "";
          return `<tspan font-family="${esc(r.fontFamily)}" font-size="${r.fontSize}"${weightAttr}${styleAttr}${decoAttr} fill="${fill}">${esc(r.text)}</tspan>`;
        })
        .join("");
      out.push(
        `<text${idAttr} x="${x}" y="${y}" font-family="${esc(first.fontFamily)}" font-size="${first.fontSize}">${tspans}</text>`
      );
    }
  });
  return out;
}

// Generate single vector compound path for sidebar checkerboard (works identically in Figma, Illustrator, Affinity, Inkscape, Photopea)
function buildCheckerboardPath(sx, sy, sw, sh, tile = 14) {
  const parts = [];
  const cols = Math.ceil(sw / tile);
  const rows = Math.ceil(sh / tile);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 2 !== 0) continue;
      const x = sx + c * tile;
      const y = sy + r * tile;
      const w = Math.min(tile, sx + sw - x);
      const h = Math.min(tile, sy + sh - y);
      if (w > 0 && h > 0) {
        parts.push(`M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}v${h.toFixed(1)}h-${w.toFixed(1)}z`);
      }
    }
  }
  return parts.join("");
}

const W = 816;
const H = 1056;
const sideX = layout.sideCol.x;
const sideW = W - sideX;
const checkerPath = buildCheckerboardPath(sideX + 2.5, 0, sideW - 2.5, H, 14);

const svg = [];
svg.push(`<?xml version="1.0" encoding="UTF-8"?>`);
svg.push(
  `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="8.5in" height="11in" viewBox="0 0 ${W} ${H}">`
);
svg.push(`  <title>Matthew Lei — Editable Layered Resume (Mint Sketchbook)</title>`);
svg.push(`  <defs>`);

// Embed local TTF fonts directly inside the SVG so Quick Look, Preview, Safari, and browsers
// render VT323 & Space Grotesk accurately offline (external @import URLs are blocked in Quick Look).
const fontFiles = [
  { family: "VT323", weight: 400, file: "VT323-Regular.ttf" },
  { family: "Space Grotesk", weight: 400, file: "SpaceGrotesk-Regular.ttf" },
  { family: "Space Grotesk", weight: 500, file: "SpaceGrotesk-Medium.ttf" },
  { family: "Space Grotesk", weight: 600, file: "SpaceGrotesk-SemiBold.ttf" },
  { family: "Space Grotesk", weight: 700, file: "SpaceGrotesk-Bold.ttf" },
];
const fontFaces = [];
for (const f of fontFiles) {
  const full = path.join(rootDir, "resume", "fonts", f.file);
  if (fs.existsSync(full)) {
    const b64 = fs.readFileSync(full).toString("base64");
    fontFaces.push(
      `      @font-face { font-family: '${f.family}'; font-weight: ${f.weight}; font-style: normal; src: url('data:font/ttf;base64,${b64}') format('truetype'); }`
    );
  }
}

svg.push(`    <style type="text/css">`);
if (fontFaces.length > 0) {
  svg.push(...fontFaces);
} else {
  svg.push(`      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&amp;family=VT323&amp;display=swap');`);
}
svg.push(`    </style>`);
if (layout.polaroid) {
  const im = layout.polaroid.img;
  svg.push(`    <clipPath id="Avatar_Clip">`);
  svg.push(`      <rect x="${im.x}" y="${im.y}" width="${im.w}" height="${im.h}" rx="6" ry="6" />`);
  svg.push(`    </clipPath>`);
}
svg.push(`  </defs>`);

// LAYER 01: Background & Grid
svg.push(`  <g id="01_Background">`);
svg.push(`    <rect id="Main_Cream_Paper" x="0" y="0" width="${sideX}" height="${H}" fill="${COLORS.cream}" />`);
svg.push(`    <rect id="Sidebar_Mint_Base" x="${sideX}" y="0" width="${sideW}" height="${H}" fill="${COLORS.mint}" />`);
svg.push(`    <path id="Sidebar_Checkerboard_Tiles" d="${checkerPath}" fill="${COLORS.check}" />`);
svg.push(
  `    <line id="Sidebar_Divider_Line" x1="${(sideX + 1.25).toFixed(2)}" y1="0" x2="${(sideX + 1.25).toFixed(2)}" y2="${H}" stroke="${COLORS.ink}" stroke-width="2.5" />`
);
svg.push(`  </g>`);

// LAYER 02: Header
svg.push(`  <g id="02_Header">`);
svg.push(`    <g id="Header_Title">`);
svg.push(
  ...renderLines(layout.header.h1Lines, {
    idPrefix: "Title_Shadow",
    colorOverride: COLORS.ink,
    dx: 2.5,
    dy: 2.5,
  }).map((s) => `      ${s}`)
);
svg.push(
  ...renderLines(layout.header.h1Lines, {
    idPrefix: "Title_Text",
    colorOverride: COLORS.teal,
  }).map((s) => `      ${s}`)
);
svg.push(`    </g>`);

const sb = layout.header.subtitleBox;
const sbCx = (sb.x + sb.w / 2).toFixed(2);
const sbCy = (sb.y + sb.h / 2).toFixed(2);
svg.push(`    <g id="Subtitle_Badge" transform="rotate(${layout.header.subtitleAngle} ${sbCx} ${sbCy})">`);
svg.push(
  `      <rect id="Subtitle_Shadow" x="${(sb.x + 3).toFixed(2)}" y="${(sb.y + 3).toFixed(2)}" width="${sb.w}" height="${sb.h}" rx="7" ry="7" fill="${COLORS.ink}" />`
);
svg.push(
  `      <rect id="Subtitle_Pill" x="${sb.x}" y="${sb.y}" width="${sb.w}" height="${sb.h}" rx="7" ry="7" fill="${COLORS.yellow}" stroke="${COLORS.ink}" stroke-width="1.8" />`
);
svg.push(
  ...renderLines(layout.header.subtitleLines, { idPrefix: "Subtitle_Text" }).map((s) => `      ${s}`)
);
svg.push(`    </g>`);

const hdrBottomY = (layout.header.box.y + layout.header.box.h - 1.25).toFixed(2);
svg.push(
  `    <line id="Header_Divider_Line" x1="${layout.header.box.x}" y1="${hdrBottomY}" x2="${(layout.header.box.x + layout.header.box.w).toFixed(2)}" y2="${hdrBottomY}" stroke="${COLORS.ink}" stroke-width="2.5" />`
);
svg.push(`  </g>`);

// LAYERS 03 & 04: Main Column Sections (Education, Experience)
layout.mainSections.forEach((sec, secIdx) => {
  const layerNum = String(secIdx + 3).padStart(2, "0");
  const secSlug = slug(sec.title);
  svg.push(`  <g id="${layerNum}_${secSlug}">`);
  // Section badge
  const b = sec.badge;
  svg.push(`    <g id="${secSlug}_Section_Badge">`);
  svg.push(
    `      <rect id="${secSlug}_Badge_Shadow" x="${(b.x + 3).toFixed(2)}" y="${(b.y + 3).toFixed(2)}" width="${b.w}" height="${b.h}" rx="6" ry="6" fill="${COLORS.teal}" />`
  );
  svg.push(
    `      <rect id="${secSlug}_Badge_Fill" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6" ry="6" fill="${COLORS.ink}" />`
  );
  svg.push(
    ...renderLines(sec.lines, { idPrefix: `${secSlug}_Badge_Text`, colorOverride: COLORS.mint }).map(
      (s) => `      ${s}`
    )
  );
  svg.push(`    </g>`);

  sec.entries.forEach((entry, entryIdx) => {
    const eSlug = `${secSlug}_${String(entryIdx + 1).padStart(2, "0")}_${slug(entry.label)}`;
    svg.push(`    <g id="${eSlug}">`);
    svg.push(
      ...renderLines(entry.heading.lines, { idPrefix: `${eSlug}_Heading` }).map((s) => `      ${s}`)
    );

    let bulletNum = 0;
    entry.items.forEach((item, itemIdx) => {
      if (item.type === "date") {
        const d = item.box;
        svg.push(`      <g id="${eSlug}_Date_Pill">`);
        svg.push(
          `        <rect x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" rx="4" ry="4" fill="${COLORS.mint}" stroke="${COLORS.ink}" stroke-width="1.2" />`
        );
        svg.push(
          ...renderLines(item.lines, { idPrefix: `${eSlug}_Date_Text` }).map((s) => `        ${s}`)
        );
        svg.push(`      </g>`);
      } else if (item.type === "para") {
        svg.push(
          ...renderLines(item.lines, { idPrefix: `${eSlug}_Info_${itemIdx + 1}` }).map(
            (s) => `      ${s}`
          )
        );
      } else if (item.type === "bullet") {
        bulletNum++;
        const firstLine = item.lines[0];
        if (firstLine) {
          const dotX = (firstLine.x - 8.5).toFixed(2);
          const dotY = (firstLine.y + firstLine.runs[0].fontSize * 0.48).toFixed(2);
          svg.push(`      <g id="${eSlug}_Bullet_${bulletNum}">`);
          svg.push(`        <circle cx="${dotX}" cy="${dotY}" r="2" fill="${COLORS.teal}" />`);
          svg.push(
            ...renderLines(item.lines, { idPrefix: `${eSlug}_Bullet_${bulletNum}_Text` }).map(
              (s) => `        ${s}`
            )
          );
          svg.push(`      </g>`);
        }
      }
    });
    svg.push(`    </g>`);
  });

  svg.push(`  </g>`);
});

// LAYER 05: Avatar Polaroid
if (layout.polaroid && avatarDataUri) {
  const pf = layout.polaroid.frame;
  const im = layout.polaroid.img;
  const cx = (pf.x + pf.w / 2).toFixed(2);
  const cy = (pf.y + pf.h / 2).toFixed(2);
  svg.push(`  <g id="05_Avatar_Polaroid" transform="rotate(${layout.polaroid.angle} ${cx} ${cy})">`);
  svg.push(
    `    <rect id="Polaroid_Shadow" x="${(pf.x + 4).toFixed(2)}" y="${(pf.y + 4).toFixed(2)}" width="${pf.w}" height="${pf.h}" rx="10" ry="10" fill="${COLORS.teal}" />`
  );
  svg.push(
    `    <rect id="Polaroid_Frame" x="${pf.x}" y="${pf.y}" width="${pf.w}" height="${pf.h}" rx="10" ry="10" fill="${COLORS.white}" stroke="${COLORS.ink}" stroke-width="2" />`
  );
  svg.push(`    <g id="Avatar_Image_Clipped" clip-path="url(#Avatar_Clip)">`);
  svg.push(
    `      <image id="Avatar_Image" overflow="visible" x="${im.x}" y="${im.y}" width="${im.w}" height="${im.h}" xlink:href="${avatarDataUri}" preserveAspectRatio="xMidYMid slice" />`
  );
  svg.push(`    </g>`);
  svg.push(
    `    <rect id="Avatar_Border" x="${im.x}" y="${im.y}" width="${im.w}" height="${im.h}" rx="6" ry="6" fill="none" stroke="${COLORS.ink}" stroke-width="1.5" />`
  );
  svg.push(`  </g>`);
}

// LAYERS 06, 07, 08: Sidebar Sections (Contact, Skills, Awards)
layout.sideSections.forEach((sec, secIdx) => {
  const layerNum = String(secIdx + 6).padStart(2, "0");
  const secSlug = slug(sec.title);
  svg.push(`  <g id="${layerNum}_${secSlug}">`);

  // Yellow section badge
  const b = sec.badge;
  svg.push(`    <g id="${secSlug}_Section_Badge">`);
  svg.push(
    `      <rect id="${secSlug}_Badge_Shadow" x="${(b.x + 2.5).toFixed(2)}" y="${(b.y + 2.5).toFixed(2)}" width="${b.w}" height="${b.h}" rx="6" ry="6" fill="${COLORS.ink}" />`
  );
  svg.push(
    `      <rect id="${secSlug}_Badge_Fill" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="6" ry="6" fill="${COLORS.yellow}" stroke="${COLORS.ink}" stroke-width="1.8" />`
  );
  svg.push(
    ...renderLines(sec.lines, { idPrefix: `${secSlug}_Badge_Text` }).map((s) => `      ${s}`)
  );
  svg.push(`    </g>`);

  // Cream card (Contact & Awards)
  if (sec.card) {
    const c = sec.card;
    svg.push(`    <g id="${secSlug}_Card">`);
    svg.push(
      `      <rect id="${secSlug}_Card_Shadow" x="${(c.x + 3).toFixed(2)}" y="${(c.y + 3).toFixed(2)}" width="${c.w}" height="${c.h}" rx="9" ry="9" fill="${COLORS.ink}" />`
    );
    svg.push(
      `      <rect id="${secSlug}_Card_Fill" x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="9" ry="9" fill="${COLORS.cream}" stroke="${COLORS.ink}" stroke-width="1.8" />`
    );
    sec.paragraphs.forEach((p, pIdx) => {
      svg.push(`      <g id="${secSlug}_Item_${String(pIdx + 1).padStart(2, "0")}">`);
      svg.push(
        ...renderLines(p.lines, { idPrefix: `${secSlug}_Item_${pIdx + 1}_Line` }).map(
          (s) => `        ${s}`
        )
      );
      svg.push(`      </g>`);
    });
    svg.push(`    </g>`);
  }

  // Skills pill chips
  if (sec.pills.length > 0) {
    svg.push(`    <g id="Skill_Chips">`);
    sec.pills.forEach((pill) => {
      const pSlug = `Skill_${slug(pill.text)}`;
      const pb = pill.box;
      svg.push(`      <g id="${pSlug}">`);
      svg.push(
        `        <rect x="${(pb.x + 2).toFixed(2)}" y="${(pb.y + 2).toFixed(2)}" width="${pb.w}" height="${pb.h}" rx="6" ry="6" fill="${COLORS.teal}" />`
      );
      svg.push(
        `        <rect x="${pb.x}" y="${pb.y}" width="${pb.w}" height="${pb.h}" rx="6" ry="6" fill="${COLORS.cream}" stroke="${COLORS.ink}" stroke-width="1.5" />`
      );
      svg.push(
        ...renderLines(pill.lines, { idPrefix: `${pSlug}_Text` }).map((s) => `        ${s}`)
      );
      svg.push(`      </g>`);
    });
    svg.push(`    </g>`);
  }

  svg.push(`  </g>`);
});

// LAYER 09: Footer & Snail Stamp
svg.push(`  <g id="09_Footer_And_Snail">`);
if (layout.footer.text) {
  svg.push(
    ...renderLines(layout.footer.text.lines, {
      idPrefix: "Footer_Website_Text",
      colorOverride: COLORS.ink,
    }).map((s) => `    ${s}`)
  );
}
if (layout.footer.snail && snailDataUri) {
  const sn = layout.footer.snail;
  svg.push(
    `    <image id="Snail_Stamp" overflow="visible" x="${sn.x}" y="${sn.y}" width="${sn.w}" height="${sn.h}" xlink:href="${snailDataUri}" preserveAspectRatio="xMidYMid meet" />`
  );
}
svg.push(`  </g>`);
svg.push(`</svg>`);

fs.writeFileSync(outSvgPath, svg.join("\n") + "\n", "utf8");
const kb = (fs.statSync(outSvgPath).size / 1024).toFixed(1);
console.log(`Exported editable layered SVG: ${path.relative(rootDir, outSvgPath)} (${kb} KB)`);
