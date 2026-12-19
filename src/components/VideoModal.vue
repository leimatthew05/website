<template>
  <Teleport to="body">
    <div
      v-if="embedId"
      class="video-modal-backdrop"
      role="dialog"
      aria-modal="true"
      @click.self="$emit('close')"
    >
      <button
        type="button"
        class="video-modal-close"
        aria-label="Close video"
        @click="$emit('close')"
      >
        ×
      </button>
      <div class="video-modal-box">
        <div class="video-modal-frame">
          <iframe
            :src="iframeSrc"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            :title="title || 'Embedded YouTube video'"
          />
        </div>
        <div v-if="title" class="video-modal-title">{{ title }}</div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, watch } from "vue";

const props = defineProps({
  embedId: { type: String, default: "" },
  title: { type: String, default: "" },
});

const emit = defineEmits(["close"]);

const iframeSrc = computed(() => {
  if (!props.embedId) return "";
  const sep = props.embedId.includes("?") ? "&" : "?";
  return `https://www.youtube.com/embed/${props.embedId}${sep}autoplay=1`;
});

function onKeyDown(e) {
  if (e.key === "Escape" && props.embedId) {
    emit("close");
  }
}

watch(
  () => props.embedId,
  (val) => {
    document.body.style.overflow = val ? "hidden" : "";
  }
);

onMounted(() => document.addEventListener("keydown", onKeyDown));
onBeforeUnmount(() => {
  document.body.style.overflow = "";
  document.removeEventListener("keydown", onKeyDown);
});
</script>

<style scoped>
.video-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 6000;
  background: rgba(0, 24, 29, 0.88);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.video-modal-close {
  position: fixed;
  top: 18px;
  right: 22px;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 2.5px solid #003038;
  background: #fff275;
  color: #003038;
  box-shadow: 3px 3px 0 #003038;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.video-modal-close:hover {
  background: #00a5be;
  color: #e5ffde;
}

.video-modal-box {
  width: min(1020px, 94vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.video-modal-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000;
  border: 3px solid #003038;
  box-shadow: 8px 8px 0 #00a5be;
  border-radius: 14px;
  overflow: hidden;
}

.video-modal-frame iframe {
  width: 100%;
  height: 100%;
  display: block;
}

.video-modal-title {
  font-family: "VT323", monospace;
  font-size: 30px;
  color: #e5ffde;
}
</style>
