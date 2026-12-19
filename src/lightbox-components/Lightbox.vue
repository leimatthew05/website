<template>
  <Teleport to="body">
    <div
      class="lb-backdrop"
      role="dialog"
      aria-modal="true"
      @mousedown="handleBackdropMouseDown"
      @touchstart="handleTouchStart"
    >
      <LightboxHeader
        :zoom-percent="Math.round(zoom * 100)"
        :can-zoom-in="zoom < MAX_ZOOM"
        :can-zoom-out="zoom > MIN_ZOOM"
        :enable-zoom="!hideZoom"
        :enable-rotate="!!showRotate"
        @zoom-in="zoomIn"
        @zoom-out="zoomOut"
        @reset-zoom="resetZoom"
        @toggle-rotate="toggleRotate"
        @close="$emit('close')"
      />

      <div class="lb-stage" @wheel.prevent="handleWheel">
        <div
          class="lb-img-wrapper"
          :class="{ 'is-zoomed': zoom > 1, 'is-dragging': isDragging }"
          :style="transformStyle"
          @mousedown.stop.prevent="startDrag"
          @touchstart.stop="startTouchDrag"
          @dblclick.stop="toggleDoubleClickZoom"
        >
          <LightboxImage
            id="modal-image-img"
            class-name="lb-img"
            :src="large || medium"
            :img-style="imgFilter ? { filter: imgFilter } : {}"
            :context-menu="!medium"
            @double-click="toggleDoubleClickZoom"
          />
        </div>
      </div>

      <div v-if="caption || subcaption || alt || zoom > 1" class="lb-footer">
        <div v-if="caption || alt" class="lb-caption-title">
          {{ caption || alt }}
        </div>
        <div v-if="subcaption" class="lb-caption-sub">{{ subcaption }}</div>
        <div v-if="zoom > 1" class="lb-hint">
          CLICK &amp; DRAG TO PAN · SCROLL OR +/− TO ZOOM · ESC TO CLOSE
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import LightboxHeader from "./LightboxHeader.vue";
import LightboxImage from "./LightboxImage.vue";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

const props = defineProps({
  medium: { type: String, default: "" },
  large: { type: String, default: "" },
  alt: { type: String, default: "" },
  caption: { type: String, default: "" },
  subcaption: { type: String, default: "" },
  hideDownload: { type: Boolean, default: true },
  hideZoom: { type: Boolean, default: false },
  showRotate: { type: Boolean, default: false },
  imageBackgroundColor: { type: String, default: "#fbfff9" },
  imgFilter: { type: String, default: undefined },
});

const emit = defineEmits(["close"]);

const zoom = ref(1);
const rotationDeg = ref(0);
const move = reactive({ x: 0, y: 0 });
const isDragging = ref(false);
let dragStart = null;
let previousBodyOverflow = "";

const transformStyle = computed(() => ({
  transform: `translate3d(${move.x}px, ${move.y}px, 0) scale(${zoom.value}) rotate(${rotationDeg.value}deg)`,
  transition: isDragging.value ? "none" : "transform 0.18s ease",
}));

function zoomIn() {
  zoom.value = Math.min(MAX_ZOOM, +(zoom.value + ZOOM_STEP).toFixed(2));
}

function zoomOut() {
  const next = Math.max(MIN_ZOOM, +(zoom.value - ZOOM_STEP).toFixed(2));
  zoom.value = next;
  if (next <= 1) {
    move.x = 0;
    move.y = 0;
  }
}

function resetZoom() {
  zoom.value = 1;
  move.x = 0;
  move.y = 0;
}

function toggleDoubleClickZoom() {
  if (zoom.value > 1) {
    resetZoom();
  } else {
    zoom.value = 2;
  }
}

function toggleRotate() {
  rotationDeg.value = (rotationDeg.value + 90) % 360;
}

function handleWheel(event) {
  if (props.hideZoom) return;
  if (event.deltaY < 0) {
    zoomIn();
  } else if (event.deltaY > 0) {
    zoomOut();
  }
}

function handleBackdropMouseDown(event) {
  if (
    event.target.classList.contains("lb-backdrop") ||
    event.target.classList.contains("lb-stage")
  ) {
    emit("close");
  }
}

function handleTouchStart(event) {
  if (
    event.target.classList.contains("lb-backdrop") ||
    event.target.classList.contains("lb-stage")
  ) {
    emit("close");
  }
}

function startDrag(event) {
  if (zoom.value <= 1) return;
  isDragging.value = true;
  dragStart = {
    x: event.clientX - move.x,
    y: event.clientY - move.y,
  };
}

function onWindowMouseMove(event) {
  if (!isDragging.value || !dragStart) return;
  move.x = event.clientX - dragStart.x;
  move.y = event.clientY - dragStart.y;
}

function onWindowMouseUp() {
  isDragging.value = false;
  dragStart = null;
}

function startTouchDrag(event) {
  if (zoom.value <= 1 || !event.touches || event.touches.length !== 1) return;
  const pt = event.touches[0];
  isDragging.value = true;
  dragStart = {
    x: pt.clientX - move.x,
    y: pt.clientY - move.y,
  };
}

function onWindowTouchMove(event) {
  if (!isDragging.value || !dragStart || !event.touches || event.touches.length !== 1) {
    return;
  }
  const pt = event.touches[0];
  move.x = pt.clientX - dragStart.x;
  move.y = pt.clientY - dragStart.y;
}

function onWindowTouchEnd() {
  isDragging.value = false;
  dragStart = null;
}

function handleKeyDown(event) {
  if (event.key === "Escape") {
    emit("close");
  } else if (event.key === "+" || event.key === "=") {
    zoomIn();
  } else if (event.key === "-") {
    zoomOut();
  } else if (event.key === "0") {
    resetZoom();
  }
}

onMounted(() => {
  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("mousemove", onWindowMouseMove);
  window.addEventListener("mouseup", onWindowMouseUp);
  window.addEventListener("touchmove", onWindowTouchMove, { passive: true });
  window.addEventListener("touchend", onWindowTouchEnd);
});

onBeforeUnmount(() => {
  document.body.style.overflow = previousBodyOverflow;
  window.removeEventListener("keydown", handleKeyDown);
  window.removeEventListener("mousemove", onWindowMouseMove);
  window.removeEventListener("mouseup", onWindowMouseUp);
  window.removeEventListener("touchmove", onWindowTouchMove);
  window.removeEventListener("touchend", onWindowTouchEnd);
});
</script>

<style>
.lb-backdrop {
  position: fixed;
  inset: 0;
  z-index: 6000;
  background: rgba(0, 24, 29, 0.88);
  backdrop-filter: blur(6px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  user-select: none;
  touch-action: none;
}

.lb-stage {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 72px 24px 56px;
  overflow: hidden;
}

.lb-img-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-in;
}

.lb-img-wrapper.is-zoomed {
  cursor: grab;
}

.lb-img-wrapper.is-dragging {
  cursor: grabbing;
}

.lb-img {
  display: block;
  max-width: min(90vw, 1180px);
  max-height: 80vh;
  width: auto;
  height: auto;
  object-fit: contain;
  background: #fbfff9;
  border: 3px solid #003038;
  box-shadow: 8px 8px 0 #00a5be;
  border-radius: 14px;
  pointer-events: auto;
  -webkit-user-drag: none;
}

.lb-footer {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 6010;
  text-align: center;
  pointer-events: none;
  max-width: 92vw;
}

.lb-caption-title {
  font-family: "VT323", monospace;
  font-size: 30px;
  line-height: 1.05;
  color: #e5ffde;
  text-shadow: 2px 2px 0 #003038;
}

.lb-caption-sub {
  font-family: "Space Grotesk", sans-serif;
  font-size: 14px;
  color: #b7dfe3;
}

.lb-hint {
  font-family: "VT323", monospace;
  font-size: 20px;
  color: #fff275;
  margin-top: 2px;
  letter-spacing: 0.04em;
}
</style>
