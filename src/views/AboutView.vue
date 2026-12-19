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
          I'm a 4th-year CalArts Character Animation student, and the showrunner
          of an indie series called "Dream Catchers"! I'm interested in
          storyboarding, animating, directing, and independent filmmaking.
        </p>
        <p class="hero-copy" style="margin-bottom: 24px">
          In my free time, I post animated shorts, music videos, and
          behind-the-scenes vlogs on my YouTube channel!
        </p>
        <div>
          <a
            class="brut-btn"
            href="/lei-matthew-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            HERE'S MY RESUME ↗
          </a>
        </div>
      </div>
    </section>

    <Contacts class="about-contacts" />

    <!-- Experience Section from Resume -->
    <section class="sketch-section" style="margin-top: 48px">
      <div class="sec-bar">
        <h2>EXPERIENCE</h2>
        <a
          class="brut-btn yellow"
          style="margin: 0; font-size: 22px; padding: 3px 14px"
          href="/lei-matthew-resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          FULL RESUME PDF ↗
        </a>
      </div>

      <div class="exp-stack">
        <article v-for="job in experience" :key="job.company" class="exp-card">
          <div class="exp-header">
            <div>
              <div class="exp-role-top">{{ job.role }}</div>
              <div class="exp-company">{{ job.company }}</div>
            </div>
            <span class="exp-date">{{ job.dates }}</span>
          </div>

          <p v-if="job.refName" class="exp-ref">
            <em>{{ job.refName }}</em> –
            <a :href="`mailto:${job.refEmail}`">{{ job.refEmail }}</a>
          </p>

          <ul class="exp-bullets">
            <li v-for="(bullet, i) in job.bullets" :key="i">{{ bullet }}</li>
          </ul>
        </article>
      </div>
    </section>
  </Layout>
</template>

<script setup>
import Layout from "../components/Layout.vue";
import Contacts from "../components/Contacts.vue";

const experience = [
  {
    company: "MAKE | Minneapolis, MN",
    role: "2D Animation Intern",
    dates: "MAY 2026 – SEP 2026",
    bullets: [
      "Animated shots for short film “An Incident At The Dancing Badger” and client work",
      "Storyboarded and visually developed various client works",
      "Created two independent animated intern videos",
    ],
  },
  {
    company: "Dream Catchers | Santa Clarita, CA",
    role: "Co-Creator, Showrunner, Animator",
    dates: "DEC 2023 – PRESENT",
    bullets: [
      "Managed a team of 50+ people and produced a YouTube animated mini-series with 6 episodes (22K subscribers, 200K+ combined views) and developing 7 more!",
      "Animated and built characters, props, and sets in Blender",
      "Recruited, trained, and led a team of animators",
    ],
  },
  {
    company: "CatCow | Virtual",
    role: "2D Animation Freelance",
    dates: "OCT 2025 – NOV 2025",
    bullets: [
      "Animated key poses for a 3-minute advertisement",
      "Revised based on notes from the art director",
    ],
  },
  {
    company: "Deep Space Discounts | Virtual",
    role: "Storyboard Freelance",
    dates: "APRIL 2025",
    refName: "Harry Barnett",
    refEmail: "deepblueink@outlook.com",
    bullets: [
      "“Deep Space Discounts” is an independent series created by YouTube animator, DeepBlueInk",
      "Storyboarded a couple scenes in various episodes in ToonBoom Harmony from script and audio",
    ],
  },
  {
    company: "Friends Collection | Virtual",
    role: "Animation Intern",
    dates: "JUNE 2024 – AUG 2024",
    refName: "Michael Kuroda",
    refEmail: "michael@borbs.com",
    bullets: [
      "Friends Collection creates plush toys designed for neurodivergent individuals",
      "Developed weekly storyboards and animated short (~30s) reels for marketing plushies in Adobe Animate",
    ],
  },
];
</script>
