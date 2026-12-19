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
          <div class="tape-label">{{ film.title }}</div>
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
  { id: "8wnvC6bMvS4", title: "The Oceanarium" },
  { id: "NhBPC8zdZbQ", title: "Normal Glasses" },
  { id: "xsVgXBbzDNg", title: "All Fish Go To Heaven" },
  { id: "IZFuBIg1mzc", title: "When The Skies Are Blue" },
  { id: "YvcD7x-NSN4", title: "Slug in Bell Pepper" },
  { id: "0UWd_K2k3mg", title: "Love Me Not" },
  { id: "nuKLxaHLWyQ", title: "dead bird." },
  { id: "8HUbtIjpKSo", title: "Butterflies" },
  { id: "LYOUUNgSQNE", title: "GIMME YOUR SNAILS!" },
  { id: "TH1-jFQ2_jY", title: "Kinda Smells Like Shit" },
  { id: "Ja5cjynxNAg", title: "A Nostalgic Summer Day" },
  { id: "G9MrWnCpNFs", title: "The Life Of The Party" },
];
</script>
