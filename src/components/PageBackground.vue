<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import homeDesktop from '../assets/images/background/background-home-desktop.jpg'
import homeTablet from '../assets/images/background/background-home-tablet.jpg'
import homeMobile from '../assets/images/background/background-home-mobile.jpg'

import destDesktop from '../assets/images/destination/background-destination-desktop.jpg'
import destTablet from '../assets/images/destination/background-destination-tablet.jpg'
import destMobile from '../assets/images/destination/background-destination-mobile.jpg'

import crewDesktop from '../assets/images/crew/background-crew-desktop.jpg'
import crewTablet from '../assets/images/crew/background-crew-tablet.jpg'
import crewMobile from '../assets/images/crew/background-crew-mobile.jpg'

import techDesktop from '../assets/images/technology/background-technology-desktop.jpg'
import techTablet from '../assets/images/technology/background-technology-tablet.jpg'
import techMobile from '../assets/images/technology/background-technology-mobile.jpg'

const route = useRoute()

const images = {
  '/': { desktop: homeDesktop, tablet: homeTablet, mobile: homeMobile },
  '/destination': { desktop: destDesktop, tablet: destTablet, mobile: destMobile },
  '/crew': { desktop: crewDesktop, tablet: crewTablet, mobile: crewMobile },
  '/technology': { desktop: techDesktop, tablet: techTablet, mobile: techMobile }
}

const bg = computed(() => {
  const page = images[route.path] || images['/']

  return {
    '--bg-desktop': `url(${page.desktop})`,
    '--bg-tablet': `url(${page.tablet})`,
    '--bg-mobile': `url(${page.mobile})`
  }
})
</script>

<template>
  <div class="bg" :style="bg" />
</template>

<style scoped>
.bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;

  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  transition: background-image 0.4s ease;
  background-image: var(--bg-mobile);
}

@media (min-width: 600px) {
  .bg {
    background-image: var(--bg-tablet);
  }
}

@media (min-width: 900px) {
  .bg {
    background-image: var(--bg-desktop);
  }
}
</style>
