<template>
  <Layout page-title="LIFE DRAWING">
    <section class="sketch-section">
      <div class="sec-bar">
        <h2>LIFE DRAWINGS <span class="sec-tag">9 PIECES</span></h2>
      </div>

      <Gallery :images="images" :columns="3" />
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
    {
      file: "/images/life/IMG_8559.jpg",
      width: 2856,
      height: 2142,
      filter: "brightness(1.0) contrast(1.03) saturate(0.7)",
    },
    {
      file: "/images/life/IMG_8556.jpg",
      width: 2856,
      height: 2142,
      filter: "brightness(1.0) contrast(1.03) saturate(0.7)",
    },
    {
      file: "/images/life/IMG_8561.jpg",
      width: 2490,
      height: 2045,
      filter: "brightness(1.0) contrast(1.03) saturate(0.7)",
    },
  ],
  [
    {
      file: "/images/life/IMG_8982.jpg",
      width: 2268,
      height: 2142,
      filter: "brightness(1.0) contrast(1.02) saturate(0.7)",
    },
    {
      file: "/images/life/IMG_8653.JPG",
      width: 2856,
      height: 2142,
      filter: "brightness(1.01) contrast(1.03) saturate(0.7)",
    },
    {
      file: "/images/life/IMG_4217.jpg",
      width: 3320,
      height: 2193,
      filter: "brightness(1.07) contrast(1.04) saturate(0.65)",
    },
  ],
  [
    {
      file: "/images/life/IMG_5153.jpg",
      width: 3868,
      height: 2948,
      filter: "brightness(0.96) contrast(1.02) saturate(0.7)",
    },
    {
      file: "/images/life/IMG_4309.jpg",
      width: 2697,
      height: 3430,
      filter: "brightness(1.13) contrast(1.06) saturate(0.6)",
    },
    {
      file: "/images/life/IMG_4311.jpg",
      width: 2871,
      height: 2153,
      filter: "brightness(1.12) contrast(1.06) saturate(0.55)",
    },
  ],
];
</script>
