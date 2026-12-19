<template>
  <Layout page-title="DREAM CATCHERS">
    <!-- Show Bible Intro -->
    <section class="sketch-section">
      <div class="sketch-card">
        <div class="dc-intro-grid">
          <div class="dc-about">
            <h3>ABOUT THE SHOW</h3>
            <p>
              Dream Catchers is an animated series that follows Star and TV, who
              are tasked with the job of traveling through people’s dreams to
              help them with their troubles. Join them, as they learn new
              things, solve problems, and make new ones!
            </p>
            <p style="margin-bottom: 0">
              We've finished making 6 episodes for Season 1, and are currently
              developing 7 more for Season 2 (set to release mid-2027)!
            </p>
          </div>

          <div class="dc-poster-frame">
            <ModalImage
              small="/images/dreamcatchers-banner.jpg"
              large="/images/dreamcatchers-banner.jpg"
              caption="Dream Catchers"
              width="100%"
            />
          </div>

          <div class="dc-role-block">
            <h3>MY ROLE</h3>
            <p>I'm a showrunner, producer, animator, and voice actor!</p>
            <p style="margin-bottom: 0">
              My friend, Val Yu, and I started this show in our first year at
              CalArts, and it grew from a couple of friends to a team of over 50
              people from across the world! This expanded my role from
              production to recruiting and managing teams of artists, animators,
              musicians, voice actors, and more.
            </p>

            <h3 style="margin-top: 24px">ANIMATION DIRECTOR</h3>
            <p style="margin-bottom: 0">
              After onboarding new animators, I created an OFFICIAL GUIDE to the
              show's animation style and pipeline to help train new animators,
              regardless of proficiency with any 3D software.
            </p>

            <div style="margin-top: 24px">
              <a
                class="brut-btn"
                style="margin-bottom: 0"
                href="https://docs.google.com/document/d/1VjG8_D_HVb4heKUQF1iC7U3Er-F6HTcNysCfp-zmIU4/edit?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                THE OFFICIAL ANIMATION GUIDE ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Season 1 Episodes -->
    <section class="sketch-section">
      <div class="sec-bar">
        <h2>SEASON 1 EPISODES <span class="sec-tag">6 EPISODES</span></h2>
      </div>
      <div class="tape-grid">
        <div
          v-for="ep in episodes"
          :key="ep.id"
          class="tape-card"
          @click="openVideo(ep)"
        >
          <div class="tape-thumb">
            <img
              :src="`https://img.youtube.com/vi/${ep.id}/hqdefault.jpg`"
              :alt="ep.title"
              loading="lazy"
            />
            <span class="tape-play">▶ PLAY</span>
          </div>
          <div class="tape-label">
            <span>{{ ep.title }}</span>
            <span class="tape-duration">{{ ep.duration }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Storyboards Deck -->
    <section class="sketch-section">
      <div class="sec-bar">
        <h2>STORYBOARDS <span class="sec-tag">1 DECK</span></h2>
        <button
          type="button"
          class="brut-btn yellow"
          style="margin: 0; font-size: 22px; padding: 3px 14px"
          @click="deckOpen = true"
        >
          ⛶ BIGGER SCREEN
        </button>
      </div>
      <div class="sketch-card" style="padding: 18px">
        <div class="board-frame">
          <iframe
            class="speakerdeck-iframe"
            frameborder="0"
            src="https://speakerdeck.com/player/72ede410c1344835a94f3b17ff5d43a7"
            title="Dream Catchers Presentation"
            allowfullscreen
            data-ratio="1.78343949044586"
          />
        </div>
      </div>
    </section>

    <!-- Visual Development Gallery -->
    <section class="sketch-section">
      <div class="sec-bar">
        <h2>VISUAL DEVELOPMENT <span class="sec-tag">9 PIECES</span></h2>
      </div>
      <Gallery :images="images" :columns="3" />
    </section>

    <!-- Follow the Show -->
    <div class="social-bar">
      <span
        style="
          font-family: 'VT323', monospace;
          font-size: 30px;
          margin-right: 8px;
        "
      >
        FOLLOW THE SHOW!
      </span>
      <a
        class="brut-btn yellow"
        href="https://thedreamcatchersshow-shop.fourthwall.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        MERCH STORE ↗
      </a>
      <a
        class="brut-btn"
        href="https://www.youtube.com/@thedreamcatchersshow"
        target="_blank"
        rel="noopener noreferrer"
      >
        YOUTUBE ↗
      </a>
      <a
        class="brut-btn alt"
        href="https://www.instagram.com/thedreamcatchersshow"
        target="_blank"
        rel="noopener noreferrer"
      >
        INSTAGRAM ↗
      </a>
      <a
        class="brut-btn alt"
        href="https://www.tiktok.com/@thedreamcatchersshow"
        target="_blank"
        rel="noopener noreferrer"
      >
        TIKTOK ↗
      </a>
      <a
        class="brut-btn alt"
        href="mailto:thedreamcatchersshow@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        EMAIL ↗
      </a>
    </div>

    <VideoModal
      :embed-id="activeVideo.embed"
      :title="activeVideo.title"
      @close="closeVideo"
    />

    <DeckModal
      :src="deckOpen ? 'https://speakerdeck.com/player/72ede410c1344835a94f3b17ff5d43a7' : ''"
      title="DREAM CATCHERS STORYBOARDS"
      @close="deckOpen = false"
    />
  </Layout>
</template>

<script setup>
import { reactive, ref } from "vue";
import Layout from "../components/Layout.vue";
import Gallery from "../components/Gallery.vue";
import VideoModal from "../components/VideoModal.vue";
import DeckModal from "../components/DeckModal.vue";
import ModalImage from "../lightbox-components/ModalImage.vue";

const deckOpen = ref(false);

const activeVideo = reactive({ embed: "", title: "" });

function openVideo(ep) {
  activeVideo.embed = ep.embed;
  activeVideo.title = ep.title;
}

function closeVideo() {
  activeVideo.embed = "";
  activeVideo.title = "";
}

const episodes = [
  { id: "gwp1oQai7vM", embed: "gwp1oQai7vM?si=ObvZt7VkNhPEF3PC", title: "Episode 1", duration: "9:47" },
  { id: "dyC-9eoKR2k", embed: "dyC-9eoKR2k?si=J3X-rEOQJmFSQUeK", title: "Episode 2", duration: "6:44" },
  { id: "XPgLdkUIoj0", embed: "XPgLdkUIoj0?si=ztdV78xQtPU78jps", title: "Episode 3", duration: "6:30" },
  { id: "oBBig20jLJs", embed: "oBBig20jLJs?si=feckcqHFHDGBLeRg", title: "Episode 4", duration: "11:12" },
  { id: "MBjFq2p95QY", embed: "MBjFq2p95QY?si=vj4TRSyvcGYDsaON", title: "Episode 5", duration: "18:52" },
  { id: "nhWmHGEhzcU", embed: "nhWmHGEhzcU?si=_8jeBsfJspHGl2nB", title: "Episode 6", duration: "6:54" },
];

const images = [
  [
    { file: "/images/Dream Catchers VisDev/DC_Visdev_2.png", width: 1920, height: 1080 },
    { file: "/images/Dream Catchers VisDev/DC_Visdev_5.png", width: 1920, height: 1080 },
    { file: "/images/Dream Catchers VisDev/DC_Visdev_1.png", width: 1920, height: 1080 },
  ],
  [
    { file: "/images/Dream Catchers VisDev/DC_Visdev_7.png", width: 1920, height: 1080 },
    { file: "/images/Dream Catchers VisDev/DC_Visdev_4.png", width: 1125, height: 1214 },
    { file: "/images/Dream Catchers VisDev/DC_Visdev_9.png", width: 2000, height: 2000 },
  ],
  [
    { file: "/images/Dream Catchers VisDev/DC_Visdev_8.png", width: 1920, height: 1080 },
    { file: "/images/Dream Catchers VisDev/DC_Visdev_6.png", width: 1920, height: 1080 },
    { file: "/images/Dream Catchers VisDev/DC_Visdev_3.png", width: 1920, height: 1080 },
  ],
];
</script>
