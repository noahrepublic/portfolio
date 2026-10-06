<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const open = ref(false)
</script>

<template>
  <header id="primary-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" @click="open = false">noahrepublic</RouterLink>

      <nav>
        <ul id="primary-navigation" :data-visible="open">
          <li><RouterLink to="/" @click="open = false">Home</RouterLink></li>
          <li><RouterLink to="/socials" @click="open = false">Socials</RouterLink></li>
        </ul>
      </nav>

      <button
        id="mobile-nav-toggle"
        aria-controls="primary-navigation"
        :aria-expanded="open"
        @click="open = !open"
      >
        <span class="sr-only">Menu</span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
#primary-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 10;
  background: #fff;
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 4rem;
}

.brand {
  font-size: 1.5rem;
  font-weight: bold;
}

#primary-navigation {
  display: flex;
  gap: 2rem;
  list-style: none;
}

#primary-navigation a {
  font-size: 1.25rem;
  font-weight: bold;
  transition: opacity 0.15s ease;
}

#primary-navigation a:hover,
#primary-navigation a.router-link-exact-active {
  opacity: 0.5;
}

#mobile-nav-toggle {
  display: none;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}

@media (max-width: 35em) {
  #mobile-nav-toggle {
    display: grid;
    gap: 6px;
    place-content: center;
    width: 2.5rem;
    height: 2.5rem;
    background: none;
    border: 0;
    cursor: pointer;
    position: relative;
    z-index: 11;
  }

  .bar {
    display: block;
    width: 1.5rem;
    height: 2px;
    background: #000;
    transition: transform 0.2s ease;
  }

  #mobile-nav-toggle[aria-expanded='true'] .bar:first-of-type {
    transform: translateY(4px) rotate(45deg);
  }
  #mobile-nav-toggle[aria-expanded='true'] .bar:last-of-type {
    transform: translateY(-4px) rotate(-45deg);
  }

  #primary-navigation {
    position: fixed;
    inset: 0 0 0 40%;
    flex-direction: column;
    gap: 1.5rem;
    padding: 6rem 2rem;
    background: rgb(250, 250, 250);
    box-shadow: -8px 0 24px rgba(0, 0, 0, 0.06);
    transform: translateX(100%);
    transition: transform 200ms ease-out;
  }

  #primary-navigation[data-visible='true'] {
    transform: translateX(0);
  }
}
</style>
