<template>
  <Layout page-title="COMPOSITING">
    <section class="sketch-section">
      <div class="tape-grid cols-2">
        <div
          v-for="(item, i) in items"
          :key="item.id"
          class="tape-card"
          @click="openVideo(item)"
        >
          <div class="tape-thumb">
            <img
              :src="`https://img.youtube.com/vi/${item.id}/hqdefault.jpg`"
              :alt="item.title"
              loading="lazy"
            />
            <span class="tape-play">▶ PLAY</span>
          </div>
          <div class="tape-label">
            <span>Compositing {{ i + 1 }}</span>
            <span class="tape-duration">{{ item.duration }}</span>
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
function openVideo(item) {
  activeVideo.embed = item.embed;
  activeVideo.title = item.title;
}
function closeVideo() {
  activeVideo.embed = "";
  activeVideo.title = "";
}

const items = [
  { id: "oMDtgr6kqUY", embed: "oMDtgr6kqUY?si=DF07PeSuXQ8EqDn3", title: "Compositing 1", duration: "1:12" },
  { id: "JbzJROmevvA", embed: "JbzJROmevvA?si=DRV8ZsqVlK7JrgkM", title: "Compositing 2", duration: "4:17" },
  { id: "ajJi2HEmfC0", embed: "ajJi2HEmfC0?si=UEYtn5mSOcigRoGT", title: "Compositing 3", duration: "4:30" },
];
</script>
