<template>
  <Layout :hide-header="true">
    <!-- Mint Sketchbook Hero Card -->
    <section class="hero-card">
      <div>
        <div class="sticker">CALARTS CHARACTER ANIMATION · 4TH YEAR</div>
        <h1 class="hero-title">MATTHEW LEI</h1>
        <p class="hero-copy">
          I'm a 4th-year CalArts Character Animation student, and the showrunner
          of an indie series called "Dream Catchers"! I'm interested in
          storyboarding, animating, directing, and independent filmmaking.
        </p>
        <div>
          <a href="#storyboards" class="brut-btn">STORYBOARDS ↓</a>
          <RouterLink to="/lifedrawing" class="brut-btn alt">
            LIFE DRAWINGS ★
          </RouterLink>
          <a
            href="/lei-matthew-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="brut-btn yellow"
          >
            RESUME ↗
          </a>
        </div>
      </div>

      <RouterLink
        to="/about/"
        class="polaroid polaroid-link"
        aria-label="Go to About page"
      >
        <img src="/images/picture.png" alt="Matthew Lei" />
        <div class="polaroid-cap">@lei_doodles · let's make cool stuff!</div>
      </RouterLink>
    </section>

    <!-- Storyboard Decks -->
    <section id="storyboards" class="sketch-section">
      <div class="sec-bar">
        <h2>STORY <span class="sec-tag">3 DECKS</span></h2>
      </div>

      <div class="board-stack">
        <div
          v-for="deck in speakerDecks"
          :key="deck.src"
          class="board-card"
        >
          <div class="board-card-header">
            <div class="board-card-title">
              #{{ deck.num }} · {{ deck.title }}
            </div>
            <button
              type="button"
              class="brut-btn yellow"
              style="margin: 0; font-size: 22px; padding: 3px 14px"
              @click="openDeck(deck)"
            >
              ⛶ BIGGER SCREEN
            </button>
          </div>

          <div class="board-frame">
            <iframe
              class="speakerdeck-iframe"
              frameborder="0"
              :src="deck.src"
              :title="deck.title"
              allowfullscreen
              data-ratio="1.78343949044586"
            />
          </div>

          <div class="board-art">
            <ModalImage
              :small="`/images/${deck.image}`"
              :large="`/images/${deck.image}`"
              :caption="deck.title"
              width="100%"
            />
          </div>
        </div>
      </div>
    </section>

    <Contacts />

    <DeckModal
      :src="activeDeck.src"
      :title="activeDeck.title"
      @close="closeDeck"
    />
  </Layout>
</template>

<script setup>
import { reactive } from "vue";
import { RouterLink } from "vue-router";
import Layout from "../components/Layout.vue";
import Contacts from "../components/Contacts.vue";
import DeckModal from "../components/DeckModal.vue";
import ModalImage from "../lightbox-components/ModalImage.vue";

const activeDeck = reactive({ src: "", title: "" });

function openDeck(deck) {
  activeDeck.src = deck.src;
  activeDeck.title = `#${deck.num} · ${deck.title}`;
}

function closeDeck() {
  activeDeck.src = "";
  activeDeck.title = "";
}

const speakerDecks = [
  {
    num: "01",
    title: "PRINCESSES",
    src: "https://speakerdeck.com/player/f44ad33319a447e99447d99d555d8307",
    image: "index/Pretend.png",
  },
  {
    num: "02",
    title: "BUTTERFLIES",
    src: "https://speakerdeck.com/player/090681a01ad54b37bb21dad7e2427f37",
    image: "index/Butterflies.png",
  },
  {
    num: "03",
    title: "SWIMMERS",
    src: "https://speakerdeck.com/player/622d96bf57fa4aab8d8c85601ef39ef2",
    image: "index/Swimmers.png",
  },
];
</script>
