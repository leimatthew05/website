<template>
  <Layout page-title="My story page is now on the homepage :)">
    <div class="sketch-card" style="text-align: center">
      <RouterLink to="/" class="brut-btn">CLICK HERE TO SEE! →</RouterLink>
    </div>
    <Contacts />
  </Layout>
</template>

<script setup>
import { RouterLink } from "vue-router";
import Layout from "../components/Layout.vue";
import Contacts from "../components/Contacts.vue";
</script>
