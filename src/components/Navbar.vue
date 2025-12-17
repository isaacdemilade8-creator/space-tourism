<template>
  <header class="nav">
    <img src="../assets/logo.svg" alt="logo" />

    <nav>
      <RouterLink to="/" exact-active-class="active">
        <span>00</span> Home
      </RouterLink>

      <RouterLink to="/destination" active-class="active">
        <span>01</span> Destination
      </RouterLink>

      <RouterLink to="/crew" active-class="active">
        <span>02</span> Crew
      </RouterLink>

      <RouterLink to="/technology" active-class="active">
        <span>03</span> Technology
      </RouterLink>
    </nav>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 3rem;
  background: url('./assets/background-home-desktop.jpg') no-repeat center center/cover;
}

nav {
  display: flex;
  gap: 3rem;
  padding: 2rem 4rem;
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(10px);
}

a {
  color: white;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 2px;
}

span {
  font-weight: bold;
  margin-right: 0.5rem;
}

.active {
  border-bottom: 2px solid white;
}
</style>
