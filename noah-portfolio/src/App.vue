<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import WebsiteHeader from './components/WebsiteHeader.vue'

import { ref } from 'vue';

const navRef = ref('nav');
</script>

<template>
  <div>
    <header>
     
    </header>

    <nav :class="navRef">
      <WebsiteHeader />
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>

    <RouterView />
  </div>
</template>



<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}


.nav {
  background-color: white;

  width: 100%;
  height: 2%;
  position: fixed;
  top: 1;
  z-index: 0;

  text-align: right;

  
  display: inline-block;
  justify-content: right;
  margin: 0;
}

.nav a {
  font-size: 1.5rem;
  text-align: right;
  display: inline-block;

  padding: 0 1rem;

  margin-right: .2%;
  margin-top: 0%;

  color: black;
  text-decoration: none;

  font-weight: bold;
  

  transform: scale(1);
}

.nav a:hover {
  color: rgb(85, 85, 85);

  transition: 0.05s;
  transform: scale(1.05);
}


</style>