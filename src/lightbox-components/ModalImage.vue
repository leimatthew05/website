<template>
  <span>
    <img
      :class="className"
      :style="thumbnailStyle"
      :src="small"
      :srcset="smallSrcSet"
      :alt="caption || alt"
      loading="lazy"
      @click="toggleModal"
    />
    <Lightbox
      v-if="modalOpen"
      :medium="medium"
      :large="large"
      :alt="alt"
      :caption="caption"
      :subcaption="subcaption"
      :hide-download="true"
      :hide-zoom="hideZoom"
      :show-rotate="showRotate"
      :image-background-color="imageBackgroundColor"
      :img-filter="imgFilter"
      @close="toggleModal"
    />
  </span>
</template>

<script setup>
import { computed, ref } from "vue";
import Lightbox from "./Lightbox.vue";

const props = defineProps({
  className: { type: String, default: "" },
  small: { type: String, required: true },
  smallSrcSet: { type: String, default: undefined },
  medium: { type: String, default: "" },
  large: { type: String, default: "" },
  alt: { type: String, default: "" },
  caption: { type: String, default: "" },
  subcaption: { type: String, default: "" },
  hideDownload: { type: Boolean, default: true },
  hideZoom: { type: Boolean, default: false },
  showRotate: { type: Boolean, default: false },
  imageBackgroundColor: { type: String, default: "black" },
  imgFilter: { type: String, default: undefined },
  height: { type: String, default: undefined },
  width: { type: String, default: undefined },
});

const modalOpen = ref(false);

const thumbnailStyle = computed(() => ({
  cursor: "pointer",
  width: props.width,
  maxWidth: "100%",
  maxHeight: props.height,
  filter: props.imgFilter,
  padding: 0,
}));

function toggleModal() {
  modalOpen.value = !modalOpen.value;
}
</script>
