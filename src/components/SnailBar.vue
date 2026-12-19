<template>
  <div v-if="!hidden" class="snail-dock" role="status" aria-label="Snail progress bar">
    <span class="snail-label-hide" style="color: var(--teal)">MATTHEW LEI</span>
    <div class="snail-rail" title="Click the snail!">
      <div
        class="snail-progress-fill"
        :style="{ width: scrollPct + '%' }"
      ></div>
      <div class="snail-walker" @click="cycleQuote">
        <svg width="30" height="19" viewBox="0 0 60 40" fill="none" aria-hidden="true">
          <path
            d="M10 32 C12 24, 42 24, 48 30 C52 34, 46 36, 10 36 Z"
            fill="#fff275"
            stroke="#003038"
            stroke-width="3.2"
          />
          <circle
            cx="24"
            cy="20"
            r="12"
            fill="#00a5be"
            stroke="#003038"
            stroke-width="3.2"
          />
          <path
            d="M24 20 C24 16, 29 16, 29 20 C29 24, 20 25, 20 19 C20 14, 28 12, 31 16"
            stroke="#e5ffde"
            stroke-width="2.4"
            stroke-linecap="round"
          />
          <path
            d="M46 26 L51 15 M42 25 L44 14"
            stroke="#003038"
            stroke-width="2.8"
            stroke-linecap="round"
          />
          <circle cx="51" cy="14" r="3" fill="#fff" stroke="#003038" stroke-width="2" />
          <circle cx="44" cy="13" r="3" fill="#fff" stroke="#003038" stroke-width="2" />
        </svg>
        <span class="snail-pill">{{ currentQuote }}</span>
      </div>
    </div>
    <span>{{ scrollPct }}%</span>
    <button
      type="button"
      class="snail-hide-btn"
      aria-label="Hide snail bar"
      title="Hide snail bar"
      @click="hidden = true"
    >
      ×
    </button>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const quotes = [
  "loading... gimme your snails!",
  "still crawling...",
  "calarts 4th yr · dream catchers!",
  "click any drawing to zoom!",
];

const quoteIndex = ref(0);
const scrollPct = ref(0);
const hidden = ref(false);

const currentQuote = computed(() => quotes[quoteIndex.value]);

function cycleQuote() {
  quoteIndex.value = (quoteIndex.value + 1) % quotes.length;
}

function updateScroll() {
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) {
    scrollPct.value = 0;
    return;
  }
  scrollPct.value = Math.min(
    100,
    Math.max(0, Math.round((window.scrollY / maxScroll) * 100))
  );
}

onMounted(() => {
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", updateScroll);
  window.removeEventListener("resize", updateScroll);
});
</script>
