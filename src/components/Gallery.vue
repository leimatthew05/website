<template>
  <div :class="gridClass">
    <div v-for="(item, idx) in flatItems" :key="idx" class="pin-card">
      <ModalImage
        :small="item.file"
        :large="item.large_file"
        :caption="item.caption"
        :subcaption="item.subcaption"
        :img-filter="item.filter"
        width="100%"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import ModalImage from "../lightbox-components/ModalImage.vue";

const props = defineProps({
  images: {
    type: Array,
    required: true,
  },
  columns: {
    type: Number,
    default: 3,
  },
});

const gridClass = computed(() =>
  props.columns === 4 ? "tape-grid cols-4" : "tape-grid"
);

const flatItems = computed(() => {
  const result = [];
  for (const row of props.images) {
    const items = Array.isArray(row) ? row : [row];
    for (const img of items) {
      result.push({
        ...img,
        large_file: img.large_file || img.file,
        caption: img.caption || "",
        subcaption: img.subcaption || "",
      });
    }
  }
  return result;
});
</script>
