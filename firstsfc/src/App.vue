<script setup>
import { ref } from 'vue'

const message = ref('Hello World! My first Vue Single File Component')
</script>

<template>
  <main id="app-root">
    <h1>{{ message }}</h1>
    <p>Built with Vue.js and hosted on Vercel.</p>
  </main>
</template>

<style scoped>
#app-root {
  font-family: system-ui, sans-serif;
  text-align: center;
  padding: 3rem 1rem;
}

h1 {
  color: #42b883;
}
</style>
