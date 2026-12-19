<template>
  <div class="page-wrap">
    <div class="mobilemenu">
      <div
        style="
          font-size: 60px;
          line-height: 1;
          margin-bottom: 24px;
          color: var(--teal);
          text-shadow: 2px 2px 0 var(--ink);
        "
      >
        MENU ★
      </div>

      <RouterLink to="/">Story</RouterLink>
      <RouterLink to="/dreamcatchers/">Dream Catchers</RouterLink>
      <RouterLink to="/shortfilms/">Short Films</RouterLink>

      <details class="mobile-submenu" open>
        <summary>Others ▾</summary>
        <div class="mobile-submenu-links">
          <RouterLink to="/animation/">Animation</RouterLink>
          <RouterLink to="/lifedrawing">Life Drawing</RouterLink>
        </div>
      </details>

      <RouterLink to="/about/">About</RouterLink>

      <div
        style="
          margin-top: 28px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
        "
      >
        <a
          class="brut-btn yellow"
          style="margin: 0; font-size: 22px"
          href="mailto:mlei@students.calarts.edu"
          target="_blank"
          rel="noopener noreferrer"
        >
          EMAIL ↗
        </a>
        <a
          class="brut-btn alt"
          style="margin: 0; font-size: 22px"
          href="https://www.instagram.com/lei_doodles"
          target="_blank"
          rel="noopener noreferrer"
        >
          INSTA ↗
        </a>
        <a
          class="brut-btn alt"
          style="margin: 0; font-size: 22px"
          href="https://www.youtube.com/@lei_doodles"
          target="_blank"
          rel="noopener noreferrer"
        >
          YOUTUBE ↗
        </a>
        <a
          class="brut-btn alt"
          style="margin: 0; font-size: 22px"
          href="https://www.linkedin.com/in/leidoodles/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LINKEDIN ↗
        </a>
      </div>
    </div>

    <SnailBar />
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
import SnailBar from "../components/SnailBar.vue";
</script>
