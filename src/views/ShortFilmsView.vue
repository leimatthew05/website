<template>
  <Layout page-title="(featured) SHORT FILMS">
    <section class="sketch-section">
      <div class="sec-bar">
        <h2>SHORT FILMS <span class="sec-tag">12 FILMS</span></h2>
      </div>

      <div class="tape-grid">
        <div
          v-for="film in films"
          :key="film.id"
          class="tape-card"
          @click="openVideo(film)"
        >
          <div class="tape-thumb">
            <img
              :src="`https://img.youtube.com/vi/${film.id}/hqdefault.jpg`"
              :alt="film.title"
              loading="lazy"
            />
            <span class="tape-play">▶ PLAY</span>
          </div>
          <div class="tape-label">
            <span>{{ film.title }}</span>
            <span class="tape-duration">{{ film.duration }}</span>
          </div>
        </div>
      </div>
    </section>

    <Contacts />

    <VideoModal
      :embed-id="activeVideo.id"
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

const activeVideo = reactive({ id: "", title: "" });

function openVideo(film) {
  activeVideo.id = film.id;
  activeVideo.title = film.title;
}

function closeVideo() {
  activeVideo.id = "";
  activeVideo.title = "";
}

const films = [
  { id: "8wnvC6bMvS4", title: "The Oceanarium", duration: "4:00" },
  { id: "NhBPC8zdZbQ", title: "Normal Glasses", duration: "4:00" },
  { id: "xsVgXBbzDNg", title: "All Fish Go To Heaven", duration: "3:19" },
  { id: "IZFuBIg1mzc", title: "When The Skies Are Blue", duration: "2:30" },
  { id: "YvcD7x-NSN4", title: "Slug in Bell Pepper", duration: "1:23" },
  { id: "0UWd_K2k3mg", title: "Love Me Not", duration: "0:55" },
  { id: "nuKLxaHLWyQ", title: "dead bird.", duration: "1:30" },
  { id: "8HUbtIjpKSo", title: "Butterflies", duration: "2:44" },
  { id: "LYOUUNgSQNE", title: "GIMME YOUR SNAILS!", duration: "0:40" },
  { id: "TH1-jFQ2_jY", title: "Kinda Smells Like Shit", duration: "4:44" },
  { id: "Ja5cjynxNAg", title: "A Nostalgic Summer Day", duration: "2:50" },
  { id: "G9MrWnCpNFs", title: "The Life Of The Party", duration: "2:17" },
];
</script>
