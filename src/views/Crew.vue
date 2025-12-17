<script setup>
import { ref, onMounted, watch } from 'vue'
import data from '../data/data.json'

const crew = data.crew

const index = ref(0)

function select(i) {
  index.value = i
}

function imageUrl(path) {
  return new URL(`../assets/images/${path}`, import.meta.url).href
}

onMounted(() => {
  console.log('Crew active image ->', imageUrl(crew[index.value].images.png))
})

watch(index, (i) => {
  console.log('Crew switched to', i, imageUrl(crew[i].images.png))
})
</script>

<template>
  <main class="crew">
    <h5><span>02</span> Meet your crew</h5>

    <div class="content">
      <!-- Text -->
      <div class="info">
        <transition name="fade" mode="out-in">
          <div :key="crew[index].name">
            <h4>{{ crew[index].role }}</h4>
            <h1>{{ crew[index].name }}</h1>
            <p>{{ crew[index].bio }}</p>
          </div>
        </transition>

        <!-- Dots -->
        <div class="dots">
          <button
            v-for="(c, i) in crew"
            :key="c.name"
            :class="{ active: i === index }"
            @click="select(i)"
          />
        </div>
      </div>

      <!-- Image -->
      <transition name="fade" mode="out-in">
        <img
          :key="crew[index].name"
          :src="imageUrl(crew[index].images.png)"
          :alt="crew[index].name"
          class="person"
        />
      </transition>
    </div>
  </main>
</template>

<style scoped>
.crew {
  padding: 4rem 6rem;
}

h5 {
  text-transform: uppercase;
  letter-spacing: 3px;
}

h5 span {
  opacity: 0.5;
  margin-right: 1rem;
}

.content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4rem;
  gap: 6rem;
}

.info {
  max-width: 40%;
}

h4 {
  font-family: 'Bellefair', serif;
  font-size: 2rem;
  opacity: 0.6;
  text-transform: uppercase;
}

h1 {
  font-family: 'Bellefair', serif;
  font-size: 3.5rem;
  margin: 1rem 0;
  text-transform: uppercase;
}

p {
  line-height: 1.7;
  max-width: 350px;
}

.person {
  height: 550px;
  object-fit: contain;
}

/* dots */
.dots {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.3);
  cursor: pointer;
}

button.active {
  background-color: white;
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
