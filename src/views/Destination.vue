<script setup>
import { ref, onMounted, watch } from 'vue'
import data from '../data/data.json'


const destinations = data.destinations


const active = ref(destinations[0])

function selectDestination(name) {
  active.value = destinations.find(d => d.name === name)
}

function imageUrl(path) {
  return new URL(`../assets/images/${path}`, import.meta.url).href
}

onMounted(() => {
  console.log('Destination active image ->', imageUrl(active.value.images.png))
})

watch(active, (val) => {
  console.log('Destination switched to', val.name, imageUrl(val.images.png))
})
</script>

<template>
  <main class="destination">
    <h5><span>01</span> Pick your destination</h5>

    <div class="content">
      <!-- Image -->
      <img
        :src="imageUrl(active.images.png)"
        :alt="active.name"
        class="planet"
      />

      <!-- Info -->
      <div class="info">
        <!-- Tabs -->
        <ul class="tabs">
          <li
            v-for="dest in destinations"
            :key="dest.name"
            :class="{ active: dest.name === active.name }"
            @click="selectDestination(dest.name)"
          >
            {{ dest.name }}
          </li>
        </ul>

        <h1>{{ active.name }}</h1>
        <p>{{ active.description }}</p>

        <div class="meta">
          <div>
            <h6>Avg. distance</h6>
            <p>{{ active.distance }}</p>
          </div>
          <div>
            <h6>Est. travel time</h6>
            <p>{{ active.travel }}</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.destination {
  padding: 4rem 6rem;
  background: url('../assets/background-destination-desktop.jpg') no-repeat center center/cover;
  height: 100vh;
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
  gap: 8rem;
  margin-top: 4rem;
  align-items: center;
}

.planet {
  width: 445px;
}

.tabs {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin-bottom: 2rem;
  cursor: pointer;
}

.tabs li {
  padding-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  opacity: 0.6;
}

.tabs li.active {
  opacity: 1;
  border-bottom: 2px solid white;
}

h1 {
  font-family: 'Bellefair', serif;
  font-size: 5rem;
  margin-bottom: 1rem;
}

.meta {
  display: flex;
  gap: 4rem;
  margin-top: 2rem;
  border-top: 1px solid rgba(255,255,255,0.2);
  padding-top: 2rem;
}

.meta h6 {
  font-size: 0.8rem;
  letter-spacing: 2px;
  opacity: 0.6;
}
</style>
