<template>
  <div>
  <PageBackground />
  <Navbar />
  <router-view />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import PageBackground from './components/PageBackground.vue';

// if (window.location === )
</script>

<style scoped>
/* div {
  min-height: 100vh;
  background: url('./assets/background-home-desktop.jpg') no-repeat center center/cover;
} */
</style>