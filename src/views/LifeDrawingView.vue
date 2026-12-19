<template>
  <Layout page-title="LIFE DRAWING">
    <section class="sketch-section">
      <div class="sec-bar">
        <h2>SKETCHBOOK STUDIES <span class="sec-tag">8 STUDIES</span></h2>
      </div>

      <Gallery :images="images" :columns="4" />
    </section>

    <Contacts />
  </Layout>
</template>

<script setup>
import Gallery from "../components/Gallery.vue";
import Layout from "../components/Layout.vue";
import Contacts from "../components/Contacts.vue";

const images = [
  [
    { file: "/images/life/IMG_8559.jpg", width: 2856, height: 2142 },
    { file: "/images/life/IMG_8556.jpg", width: 2856, height: 2142 },
    { file: "/images/life/IMG_8982.jpg", width: 2268, height: 2142 },
  ],
  [
    { file: "/images/life/IMG_8653.JPG", width: 2856, height: 2142 },
    { file: "/images/life/IMG_4217.jpg", width: 3320, height: 2193 },
  ],
  [
    { file: "/images/life/IMG_5153.jpg", width: 3868, height: 2948 },
    { file: "/images/life/IMG_4309.jpg", width: 2697, height: 3430 },
    { file: "/images/life/IMG_4311.jpg", width: 2871, height: 2153 },
  ],
];
</script>
