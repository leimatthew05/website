<template>
  <Layout page-title="ABOUT">
    <section class="hero-card" style="margin-bottom: 36px">
      <div class="polaroid" style="transform: rotate(-1.5deg)">
        <img src="/images/picture.png" alt="Matthew Lei" />
        <div class="polaroid-cap">@lei_doodles · CalArts Character Animation</div>
      </div>

      <div>
        <div class="sticker">HELLO! LET'S MAKE COOL STUFF ★</div>
        <p class="hero-copy" style="margin-bottom: 16px">
          Hi! I'm a 4th year CalArts Character Animation student, and the
          showrunner of an indie series called "Dream Catchers"! I'm interested
          in storyboarding, animating, directing, and just making cool stuff
          with cool people.
        </p>
        <p class="hero-copy" style="margin-bottom: 24px">
          In my free time, I post animated shorts, music videos, and
          behind-the-scenes vlogs on my YouTube channel!
        </p>
        <div>
          <a
            class="brut-btn"
            href="https://drive.google.com/file/d/16vx5Ypwd-A0e9iCWvx9J-YOMdUfDr-mk/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            HERE'S MY RESUME ↗
          </a>
        </div>
      </div>
    </section>

    <Contacts />
  </Layout>
</template>

<script setup>
import Layout from "../components/Layout.vue";
import Contacts from "../components/Contacts.vue";
</script>
