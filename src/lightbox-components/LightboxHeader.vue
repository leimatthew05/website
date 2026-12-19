<template>
  <div class="lb-controls">
    <template v-if="enableZoom">
      <button
        type="button"
        class="lb-btn"
        aria-label="Zoom out"
        title="Zoom out (-)"
        :disabled="!canZoomOut"
        @click.stop="$emit('zoomOut')"
      >
        −
      </button>
      <button
        type="button"
        class="lb-btn lb-btn-pct"
        aria-label="Reset zoom"
        title="Reset zoom (0)"
        @click.stop="$emit('resetZoom')"
      >
        {{ zoomPercent }}%
      </button>
      <button
        type="button"
        class="lb-btn"
        aria-label="Zoom in"
        title="Zoom in (+)"
        :disabled="!canZoomIn"
        @click.stop="$emit('zoomIn')"
      >
        +
      </button>
    </template>

    <button
      v-if="enableRotate"
      type="button"
      class="lb-btn"
      aria-label="Rotate image"
      title="Rotate 90°"
      @click.stop="$emit('toggleRotate')"
    >
      ↻
    </button>

    <button
      type="button"
      class="lb-btn lb-btn-close"
      aria-label="Close image preview"
      title="Close (Esc)"
      @click.stop="$emit('close')"
    >
      ×
    </button>
  </div>
</template>

<script setup>
defineProps({
  zoomPercent: { type: Number, default: 100 },
  canZoomIn: { type: Boolean, default: true },
  canZoomOut: { type: Boolean, default: false },
  enableZoom: { type: Boolean, default: true },
  enableRotate: { type: Boolean, default: false },
});

defineEmits(["zoomIn", "zoomOut", "resetZoom", "toggleRotate", "close"]);
</script>

<style scoped>
.lb-controls {
  position: fixed;
  top: 18px;
  right: 22px;
  z-index: 6010;
  display: flex;
  align-items: center;
  gap: 8px;
}

.lb-btn {
  min-width: 44px;
  height: 44px;
  padding: 0 12px;
  border-radius: 12px;
  border: 2.5px solid #003038;
  background: #e5ffde;
  color: #003038;
  box-shadow: 3px 3px 0 #003038;
  font-family: "VT323", monospace;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.12s ease, background-color 0.12s ease, color 0.12s ease;
}

.lb-btn:hover:not(:disabled) {
  background: #00a5be;
  color: #e5ffde;
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 #003038;
}

.lb-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.lb-btn-pct {
  background: #fbfff9;
  font-size: 22px;
  min-width: 64px;
}

.lb-btn-close {
  background: #fff275;
  color: #003038;
}

.lb-btn-close:hover:not(:disabled) {
  background: #00a5be;
  color: #e5ffde;
}
</style>
