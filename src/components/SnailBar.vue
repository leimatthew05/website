<template>
  <div v-if="!hidden" class="snail-dock" role="status" aria-label="Snail progress bar">
    <span class="snail-label-hide" style="color: var(--teal)">MATTHEW LEI</span>
    <div class="snail-rail" title="Click the snail!">
      <div
        class="snail-progress-fill"
        :style="{ width: scrollPct + '%' }"
      ></div>
      <div class="snail-walker" @click="cycleQuote">
        <img
          src="/images/snail.png"
          alt="Snail"
          class="snail-icon"
        />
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
  "GIMME YOUR SNAILS!",
  "click any drawing to zoom!",
  "my socials lurk down below...",
  "hey! that tickles!",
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
