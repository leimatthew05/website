<template>
  <Layout page-title="404">
    <div class="sketch-card" style="text-align: center">
      <h3>PAGE NOT FOUND</h3>
      <p>Sorry, we couldn't find what you were looking for.</p>
      <RouterLink to="/" class="brut-btn" style="margin-top: 12px">
        GO HOME →
      </RouterLink>
    </div>
  </Layout>
</template>

<script setup>
import { RouterLink } from "vue-router";
import Layout from "../components/Layout.vue";
</script>
