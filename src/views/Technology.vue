<script setup>
import { ref, onMounted, watch } from 'vue'
import data from '../data/data.json'

const tech = data.technology

const index = ref(0)

function select(i) {
  index.value = i
}

function imageUrl(path) {
  return new URL(`../assets/images/${path}`, import.meta.url).href
}

onMounted(() => {
  console.log('Tech active images ->', imageUrl(tech[index.value].images.landscape), imageUrl(tech[index.value].images.portrait))
})

watch(index, (i) => {
  console.log('Tech switched to', i, imageUrl(tech[i].images.landscape), imageUrl(tech[i].images.portrait))
})
</script>

<template>
  <main class="tech">
    <h5><span>03</span> space launch 101</h5>

    <div class="content">
      <!-- buttons -->
      <div class="buttons">
        <button
          v-for="(t, i) in tech"
          :key="t.name"
          :class="{ active: i === index }"
          @click="select(i)"
        >
          {{ i + 1 }}
        </button>
      </div>

      <!-- text -->
      <transition name="fade" mode="out-in">
        <div :key="tech[index].name" class="info">
          <h6>The terminology…</h6>
          <h1>{{ tech[index].name }}</h1>
          <p>{{ tech[index].description }}</p>
        </div>
      </transition>

      <!-- image -->
      <transition name="fade" mode="out-in">
        <picture :key="tech[index].name" class="image">
          <!-- desktop -->
          <source
            media="(min-width: 900px)"
            :srcset="imageUrl(tech[index].images.portrait)"
          />
          <!-- mobile -->
          <img :src="imageUrl(tech[index].images.landscape)" :alt="tech[index].name" />
        </picture>
      </transition>
    </div>
  </main>
</template>

<style scoped>
.tech {
  padding: 4rem 6rem;
  text-transform: uppercase;
}

h5 {
  letter-spacing: 3px;
}

h5 span {
  opacity: 0.5;
  margin-right: 1rem;
}

.content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4rem;
  gap: 4rem;
}

.buttons {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

button {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.4);
  background: transparent;
  font-size: 1.5rem;
  color: white;
  cursor: pointer;
}

button.active {
  background: white;
  color: black;
}

.info {
  max-width: 500px;
}

h6 {
  font-size: 0.9rem;
  opacity: 0.6;
  letter-spacing: 2px;
  margin-bottom: 1rem;
}

h1 {
  font-family: 'Bellefair', serif;
  font-size: 3rem;
  margin-bottom: 1rem;
}

p {
  line-height: 1.7;
  max-width: 480px;
  text-transform: none;
}

.image img {
  width: 500px;
  height: auto;
  object-fit: cover;
}

/* fade animation */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
