<template>
  <Layout page-title="ANIMATION">
    <section class="sketch-section">
      <div class="sec-bar">
        <h2>CHARACTER ANIMATION <span class="sec-tag">2 REELS</span></h2>
      </div>

      <div class="tape-grid cols-2">
        <div
          v-for="reel in reels"
          :key="reel.id"
          class="tape-card"
          @click="openVideo(reel)"
        >
          <div class="tape-thumb">
            <img
              :src="`https://img.youtube.com/vi/${reel.id}/hqdefault.jpg`"
              :alt="reel.title"
              loading="lazy"
            />
            <span class="tape-play">▶ PLAY</span>
          </div>
          <div class="tape-label">
            <span>{{ reel.title }}</span>
            <span class="tape-duration">{{ reel.duration }}</span>
          </div>
        </div>
      </div>
    </section>

    <Contacts />

    <VideoModal
      :embed-id="activeVideo.embed"
      :title="activeVideo.title"
      @close="closeVideo"
    />
  </Layout>
</template>

<script setup>
import { reactive } from "vue";
import Layout from "../components/Layout.vue";
import Contacts from "../components/Contacts.vue";
import VideoModal from "../components/VideoModal.vue";

const activeVideo = reactive({ embed: "", title: "" });

function openVideo(reel) {
  activeVideo.embed = reel.embed;
  activeVideo.title = reel.title;
}

function closeVideo() {
  activeVideo.embed = "";
  activeVideo.title = "";
}

const reels = [
  { id: "S7ZNqNpDPXk", embed: "S7ZNqNpDPXk?si=EQIMROVkJVR8E29R", title: "2026 Animation Reel", duration: "1:18" },
  { id: "q80Uv_p8u2I", embed: "q80Uv_p8u2I?si=2elumxVcXuObQmsT", title: "2024 Animation Reel", duration: "1:00" },
];
</script>
