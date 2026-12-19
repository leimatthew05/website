<template>
  <Teleport to="body">
    <div
      v-if="src"
      class="deck-modal-backdrop"
      role="dialog"
      aria-modal="true"
      @click.self="$emit('close')"
    >
      <button
        type="button"
        class="deck-modal-close"
        aria-label="Close storyboard preview"
        @click="$emit('close')"
      >
        ×
      </button>
      <div class="deck-modal-box">
        <div class="deck-modal-frame">
          <iframe
            :src="src"
            frameborder="0"
            allowfullscreen
            :title="title || 'Storyboard Deck'"
          />
        </div>
        <div v-if="title" class="deck-modal-title">{{ title }}</div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { onBeforeUnmount, onMounted, watch } from "vue";

const props = defineProps({
  src: { type: String, default: "" },
  title: { type: String, default: "" },
});

const emit = defineEmits(["close"]);

function onKeyDown(e) {
  if (e.key === "Escape" && props.src) {
    emit("close");
  }
}

watch(
  () => props.src,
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
.deck-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 6000;
  background: rgba(0, 24, 29, 0.9);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.deck-modal-close {
  position: fixed;
  top: 16px;
  right: 20px;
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
  z-index: 6001;
}

.deck-modal-close:hover {
  background: #00a5be;
  color: #e5ffde;
}

.deck-modal-box {
  width: min(1320px, 95vw);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.deck-modal-frame {
  width: 100%;
  height: min(84vh, 800px);
  background: #000;
  border: 3px solid #003038;
  box-shadow: 8px 8px 0 #00a5be;
  border-radius: 14px;
  overflow: hidden;
}

.deck-modal-frame iframe {
  width: 100%;
  height: 100%;
  display: block;
}

.deck-modal-title {
  font-family: "VT323", monospace;
  font-size: 30px;
  color: #e5ffde;
}
</style>
