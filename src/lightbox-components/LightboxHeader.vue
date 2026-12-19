<template>
  <div class="__modal_image__header">
    <span class="__modal_image__icon_menu">
      <a
        v-if="enableDownload"
        :href="image"
        download
        @click="handleDownload"
      >
        <svg
          fill="#ffffff"
          height="24"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
          <path d="M0 0h24v24H0z" fill="none" />
        </svg>
      </a>
      <a v-if="enableZoom" @click="$emit('toggleZoom', $event)">
        <svg
          v-if="zoomed"
          fill="#ffffff"
          height="24"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0h24v24H0z" fill="none" />
          <path
            d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"
          />
        </svg>
        <svg
          v-else
          fill="#ffffff"
          height="24"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 0h24v24H0z" fill="none" />
          <path
            d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"
          />
        </svg>
      </a>
      <a v-if="enableRotate" @click="$emit('toggleRotate', $event)">
        <svg
          fill="#ffffff"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path fill="none" d="M0 0h24v24H0V0zm0 0h24v24H0V0z" />
          <path
            d="M7.47 21.49C4.2 19.93 1.86 16.76 1.5 13H0c.51 6.16 5.66 11 11.95 11 .23 0 .44-.02.66-.03L8.8 20.15l-1.33 1.34zM12.05 0c-.23 0-.44.02-.66.04l3.81 3.81 1.33-1.33C19.8 4.07 22.14 7.24 22.5 11H24c-.51-6.16-5.66-11-11.95-11zM16 14h2V8c0-1.11-.9-2-2-2h-6v2h6v6zm-8 2V4H6v2H4v2h2v8c0 1.1.89 2 2 2h8v2h2v-2h2v-2H8z"
          />
        </svg>
      </a>
      <a @click="$emit('close')">
        <svg
          fill="#ffffff"
          height="24"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
          />
          <path d="M0 0h24v24H0z" fill="none" />
        </svg>
      </a>
    </span>
    <span v-if="caption || subcaption || alt" class="__modal_image__caption">
      <template v-if="caption || subcaption">
        <span>
          <h3 v-if="caption">{{ caption }}</h3>
          <h4 v-if="subcaption">{{ subcaption }}</h4>
        </span>
      </template>
      <template v-else>{{ alt }}</template>
    </span>
  </div>
</template>

<script setup>
const props = defineProps({
  image: { type: String, required: true },
  alt: { type: String, default: "" },
  caption: { type: String, default: "" },
  subcaption: { type: String, default: "" },
  zoomed: { type: Boolean, default: false },
  enableDownload: { type: Boolean, default: false },
  enableZoom: { type: Boolean, default: true },
  enableRotate: { type: Boolean, default: false },
});

defineEmits(["toggleZoom", "toggleRotate", "close"]);

function isCrossOrigin(href) {
  return (
    document.location.hostname !== new URL(href, document.location).hostname
  );
}

function handleDownload(event) {
  if (!isCrossOrigin(props.image)) {
    return;
  }

  event.preventDefault();

  fetch(props.image)
    .then((res) => {
      if (!res.ok) {
        console.error(
          "Failed to download image, HTTP status " +
            res.status +
            " from " +
            props.image
        );
      }

      return res.blob().then((blob) => {
        const tmpAnchor = document.createElement("a");
        tmpAnchor.setAttribute("download", props.image.split("/").pop());
        tmpAnchor.href = URL.createObjectURL(blob);
        tmpAnchor.click();
      });
    })
    .catch((err) => {
      console.error(err);
      console.error("Failed to download image from " + props.image);
    });
}
</script>
