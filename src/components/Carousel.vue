<template>
  <div v-if="count > 0" :style="containerStyle">
    <div :style="viewportStyle" aria-roledescription="carousel">
      <button
        type="button"
        aria-label="Previous"
        :style="{ ...arrowBase, left: '8px' }"
        @click="prev"
      >
        ‹
      </button>

      <div :style="trackStyle">
        <div v-for="(item, i) in flat" :key="i" :style="slideStyle">
          <div
            style="
              width: 100%;
              height: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
            "
          >
            <div style="max-width: 100%; max-height: 100%">
              <ModalImage
                :small="item.src"
                :large="item.large"
                :alt="shouldShowCaption(item.caption) ? item.caption : ''"
                :height="typeof height === 'number' ? `${height}px` : height"
                width="100%"
              />
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Next"
        :style="{ ...arrowBase, right: '8px' }"
        @click="next"
      >
        ›
      </button>

      <div
        style="
          position: absolute;
          bottom: 8px;
          right: 12px;
          color: #fff;
          background: rgba(0, 0, 0, 0.4);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 13px;
        "
      >
        {{ index + 1 }} / {{ count }}
      </div>
    </div>

    <div
      v-if="showThumbnails"
      :style="thumbBarStyle"
      role="tablist"
      aria-label="Thumbnails"
    >
      <img
        v-for="(item, i) in flat"
        :key="i"
        :src="item.thumb"
        alt=""
        role="button"
        tabindex="0"
        :style="thumbStyle(i === index)"
        @keydown="onThumbKeyDown($event, i)"
        @click="index = i"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import ModalImage from "../lightbox-components/ModalImage.vue";

const props = defineProps({
  images: { type: Array, default: () => [] },
  width: { type: [Number, String], default: 900 },
  height: { type: [Number, String], default: 600 },
  showThumbnails: { type: Boolean, default: true },
});

const flat = computed(() => {
  const list = Array.isArray(props.images) ? props.images.flat(Infinity) : [];
  return list.map((it) => {
    if (typeof it === "string") return { src: it, thumb: it, large: it, caption: "" };
    const src = it.file || it.src || it.small || it;
    const large = it.large_file || it.large || it.file || src;
    const thumb = it.thumb || it.file || it.src || src;
    return {
      src,
      large,
      thumb,
      caption: it.caption || it.alt || "",
    };
  });
});

const count = computed(() => flat.value.length);
const index = ref(0);

watch(count, (newCount) => {
  if (index.value >= newCount) {
    index.value = Math.max(0, newCount - 1);
  }
});

function prev() {
  if (count.value === 0) return;
  index.value = (index.value - 1 + count.value) % count.value;
}

function next() {
  if (count.value === 0) return;
  index.value = (index.value + 1) % count.value;
}

function onKey(e) {
  if (e.key === "ArrowLeft") prev();
  if (e.key === "ArrowRight") next();
}

function onThumbKeyDown(e, i) {
  if (e.key === "Enter" || e.key === " ") {
    index.value = i;
  }
}

onMounted(() => {
  window.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
});

function shouldShowCaption(caption) {
  if (!caption) return false;
  if (/\.[a-zA-Z0-9]{2,4}$/.test(caption)) return false;
  return true;
}

const containerStyle = computed(() => ({
  width: "100%",
  maxWidth: typeof props.width === "number" ? `${props.width}px` : props.width,
  margin: "0 auto",
}));

const viewportStyle = computed(() => ({
  width: "100%",
  height: typeof props.height === "number" ? `${props.height}px` : props.height,
  overflow: "hidden",
  position: "relative",
  background: "#000",
}));

const trackStyle = computed(() => ({
  display: "flex",
  transition: "transform 400ms ease",
  transform: `translateX(-${index.value * 100}%)`,
}));

const slideStyle = {
  flex: "0 0 100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const arrowBase = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  background: "rgba(0,0,0,0.5)",
  border: "none",
  color: "#fff",
  width: "44px",
  height: "44px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  zIndex: 20,
  pointerEvents: "auto",
  borderRadius: "4px",
};

const thumbBarStyle = {
  display: "flex",
  gap: "8px",
  overflowX: "auto",
  paddingTop: "12px",
  justifyContent: "center",
};

function thumbStyle(active) {
  return {
    width: "80px",
    height: "60px",
    objectFit: "cover",
    cursor: "pointer",
    border: active ? "3px solid #007acc" : "2px solid rgba(0,0,0,0.15)",
    boxSizing: "border-box",
  };
}
</script>
