<template>
  <div class="video-responsive">
    <iframe
      :src="`https://www.youtube.com/embed/${embedId}`"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      title="Embedded youtube"
    />
  </div>
</template>

<script setup>
defineProps({
  embedId: {
    type: String,
    required: true,
  },
});
</script>
