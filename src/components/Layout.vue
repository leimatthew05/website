<template>
  <div class="layout">
    <div class="page-wrap">
      <Menu />

      <div v-if="!hideHeader" class="page-header-banner">
        <h1>MATTHEW LEI</h1>
        <div v-if="pageTitle" class="page-subtitle-pill">{{ pageTitle }}</div>
      </div>

      <main>
        <slot />
      </main>
    </div>

    <SnailBar />
  </div>
</template>

<script setup>
import Menu from "./Menu.vue";
import SnailBar from "./SnailBar.vue";

defineProps({
  pageTitle: {
    type: String,
    default: "",
  },
  hideHeader: {
    type: Boolean,
    default: false,
  },
});
</script>
