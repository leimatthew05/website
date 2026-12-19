<template>
  <nav class="retro-nav" aria-label="Main navigation">
    <RouterLink to="/" class="retro-brand">MATTHEW LEI ★</RouterLink>

    <!-- Desktop Navigation -->
    <div class="desktop-only">
      <div class="retro-links">
        <RouterLink class="retro-nav-link" to="/">Story</RouterLink>
        <RouterLink class="retro-nav-link" to="/dreamcatchers/">DreamCatchers</RouterLink>
        <RouterLink class="retro-nav-link" to="/shortfilms/">ShortFilms</RouterLink>

        <div ref="dropdownRef" class="retro-dropdown">
          <button
            type="button"
            class="retro-dropdown-toggle"
            :class="{ open: dropdownOpen }"
            :aria-expanded="dropdownOpen"
            @click="toggleDropdown"
          >
            Others
            <span style="font-size: 16px">{{ dropdownOpen ? "▴" : "▾" }}</span>
          </button>
          <div v-if="dropdownOpen" class="retro-dropdown-menu">
            <RouterLink
              class="retro-dropdown-item"
              to="/animation/"
              @click="closeDropdown"
            >
              Animation
            </RouterLink>
            <RouterLink
              class="retro-dropdown-item"
              to="/lifedrawing"
              @click="closeDropdown"
            >
              LifeDrawing
            </RouterLink>
          </div>
        </div>

        <RouterLink class="retro-nav-link" to="/about/">About</RouterLink>
      </div>
    </div>

    <!-- Mobile Navigation Trigger -->
    <div class="mobile-only">
      <RouterLink
        to="/mobilemenu"
        class="brut-btn yellow"
        style="margin: 0; font-size: 22px; padding: 3px 14px"
      >
        MENU ☰
      </RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";

const dropdownOpen = ref(false);
const dropdownRef = ref(null);

function toggleDropdown() {
  dropdownOpen.value = !dropdownOpen.value;
}

function closeDropdown() {
  dropdownOpen.value = false;
}

function handleDocumentClick(event) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    dropdownOpen.value = false;
  }
}

function handleKeyDown(event) {
  if (event.key === "Escape") {
    dropdownOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
  document.addEventListener("keydown", handleKeyDown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
  document.removeEventListener("keydown", handleKeyDown);
});
</script>
