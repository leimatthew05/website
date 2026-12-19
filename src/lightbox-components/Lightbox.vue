<template>
  <Teleport to="body">
    <div
      class="__modal_image__modal_container"
      :style="{ '--lightbox-img-bg': imageBackgroundColor }"
    >
      <div
        ref="contentEl"
        class="__modal_image__modal_content"
        @mousedown="handleMouseDownOrTouchStart"
        @mouseup="handleMouseUpOrTouchEnd"
        @mousemove="handleMouseMoveOrTouchMove"
        @touchstart="handleMouseDownOrTouchStart"
        @touchend="handleMouseUpOrTouchEnd"
        @touchmove="handleMouseMoveOrTouchMove"
      >
        <LightboxImage
          v-if="zoomed"
          id="modal-image-img"
          class-name="__modal_image__large_img"
          :src="large || medium"
          :img-style="largeTransformStyle"
          @double-click="toggleZoom"
        />
        <LightboxImage
          v-else
          id="modal-image-img"
          class-name="__modal_image__medium_img"
          :src="medium || large"
          :context-menu="!medium"
          :img-style="mediumTransformStyle"
          @double-click="toggleZoom"
        />
      </div>

      <LightboxHeader
        :image="large || medium"
        :alt="alt"
        :caption="caption"
        :subcaption="subcaption"
        :zoomed="zoomed"
        :enable-download="!hideDownload"
        :enable-zoom="!hideZoom"
        :enable-rotate="!!showRotate"
        @toggle-zoom="toggleZoom"
        @toggle-rotate="toggleRotate"
        @close="$emit('close')"
      />
    </div>
  </Teleport>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import LightboxHeader from "./LightboxHeader.vue";
import LightboxImage from "./LightboxImage.vue";

const props = defineProps({
  medium: { type: String, default: "" },
  large: { type: String, default: "" },
  alt: { type: String, default: "" },
  caption: { type: String, default: "" },
  subcaption: { type: String, default: "" },
  hideDownload: { type: Boolean, default: true },
  hideZoom: { type: Boolean, default: false },
  showRotate: { type: Boolean, default: false },
  imageBackgroundColor: { type: String, default: "black" },
});

const emit = defineEmits(["close"]);

const contentEl = ref(null);
const move = reactive({ x: 0, y: 0 });
const moveStart = ref(undefined);
const zoomed = ref(false);
const rotationDeg = ref(0);
let previousBodyOverflow = "";

const largeTransformStyle = computed(() => {
  const transform = `translate3d(-50%, -50%, 0) translate3d(${move.x}px, ${move.y}px, 0) rotate(${rotationDeg.value}deg)`;
  return {
    transform,
    WebkitTransform: transform,
    MsTransform: transform,
  };
});

const mediumTransformStyle = computed(() => {
  const transform = `translate3d(-50%, -50%, 0) rotate(${rotationDeg.value}deg)`;
  return {
    transform,
    WebkitTransform: transform,
    MsTransform: transform,
  };
});

function handleKeyDown(event) {
  if (event.keyCode === 27 || event.keyCode === 13) {
    emit("close");
  }
}

onMounted(() => {
  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", handleKeyDown, false);
});

onBeforeUnmount(() => {
  document.body.style.overflow = previousBodyOverflow;
  document.removeEventListener("keydown", handleKeyDown, false);
});

function getCoordinatesIfOverImg(event) {
  const point = event.changedTouches ? event.changedTouches[0] : event;

  if (point.target.id !== "modal-image-img") {
    return undefined;
  }

  const dim = contentEl.value.getBoundingClientRect();
  const x = point.clientX - dim.left;
  const y = point.clientY - dim.top;

  return { x, y };
}

function handleMouseDownOrTouchStart(event) {
  event.preventDefault();

  if (event.touches && event.touches.length > 1) {
    return;
  }

  const coords = getCoordinatesIfOverImg(event);

  if (!coords) {
    emit("close");
    return;
  }

  if (!zoomed.value) {
    return;
  }

  moveStart.value = {
    x: coords.x - move.x,
    y: coords.y - move.y,
  };
}

function handleMouseMoveOrTouchMove(event) {
  event.preventDefault();

  if (!zoomed.value || !moveStart.value) {
    return;
  }

  if (event.touches && event.touches.length > 1) {
    return;
  }

  const coords = getCoordinatesIfOverImg(event);
  if (!coords) {
    return;
  }

  move.x = coords.x - moveStart.value.x;
  move.y = coords.y - moveStart.value.y;
}

function handleMouseUpOrTouchEnd() {
  moveStart.value = undefined;
}

function toggleZoom(event) {
  event.preventDefault();
  if (zoomed.value) {
    move.x = 0;
    move.y = 0;
  }
  zoomed.value = !zoomed.value;
}

function toggleRotate(event) {
  event.preventDefault();
  if (rotationDeg.value === 360) {
    rotationDeg.value = 90;
    return;
  }
  rotationDeg.value += 90;
}
</script>

<style>
.__modal_image__modal_container {
  position: fixed;
  z-index: 5000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  touch-action: none;
  overflow: hidden;
}

.__modal_image__modal_content {
  position: relative;
  height: 100%;
  width: 100%;
}

.__modal_image__modal_content img,
.__modal_image__modal_content svg {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate3d(-50%, -50%, 0);
  -webkit-transform: translate3d(-50%, -50%, 0);
  -ms-transform: translate3d(-50%, -50%, 0);
  overflow: hidden;
}

.__modal_image__medium_img {
  max-width: 98%;
  max-height: 98%;
  background-color: var(--lightbox-img-bg, black);
}

.__modal_image__large_img {
  cursor: move;
  background-color: var(--lightbox-img-bg, black);
}

.__modal_image__icon_menu a {
  display: inline-block;
  font-size: 40px;
  cursor: pointer;
  line-height: 40px;
  box-sizing: border-box;
  border: none;
  padding: 0px 5px 0px 5px;
  margin-left: 10px;
  color: white;
  background-color: rgba(0, 0, 0, 0);
}

.__modal_image__icon_menu {
  display: inline-block;
  float: right;
}

.__modal_image__caption {
  display: inline-block;
  color: white;
  font-size: 120%;
  padding: 10px;
  margin: 0;
}

.__modal_image__header {
  position: absolute;
  top: 0;
  width: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  overflow: hidden;
}
</style>
