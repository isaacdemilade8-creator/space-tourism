<template>
  <main class="home">
    <div class="text">
      <h5 class="vertext">So, you want to travel to</h5>
      <h1>Space</h1>
      <p class="pin">
        Let’s face it; if you want to go to space, you might as well genuinely go to 
  outer space and not hover kind of on the edge of it. Well sit back, and relax 
  because we’ll give you a truly out of this world experience!
      </p>
    </div>

    <router-link to="/destination" class="explore">Explore</router-link>
  </main>
</template>

<style scoped>
.home {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6rem;
  background: url('../assets/background-home-desktop.jpg') no-repeat center center/cover;
}

h1 {
  font-family: 'Bellefair', serif;
  font-size: 8rem;
}

.explore {
display: inline-flex;
align-items: center;
justify-content: center;
width: 250px;
height: 250px;
border-radius: 50%;
font-size: 1.5rem;
/* border: 2px solid red; */
cursor: pointer;
color: black;
text-decoration: none;
background-color: white;
}
.pin {
  line-height: 1.8rem;
}
.text {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 450px;
}
.explore {
  color: black;
}
</style>
