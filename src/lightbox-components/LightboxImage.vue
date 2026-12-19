<template>
  <div>
    <svg
      v-if="loading"
      fill="#ffffff"
      height="48"
      viewBox="0 0 24 24"
      width="48"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z"
      />
      <path d="M0 0h24v24H0V0z" fill="none" />
    </svg>
    <img
      :id="id"
      :class="className"
      :src="src"
      :style="imgStyle"
      @load="handleOnLoad"
      @dblclick="$emit('doubleClick', $event)"
      @contextmenu="handleOnContextMenu"
    />
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  id: { type: String, default: "" },
  className: { type: String, default: "" },
  src: { type: String, required: true },
  imgStyle: { type: Object, default: () => ({}) },
  contextMenu: { type: Boolean, default: true },
});

defineEmits(["doubleClick"]);

const loading = ref(true);

watch(
  () => props.src,
  () => {
    loading.value = true;
  }
);

function handleOnLoad() {
  loading.value = false;
}

function handleOnContextMenu(event) {
  if (!props.contextMenu) {
    event.preventDefault();
  }
}
</script>
