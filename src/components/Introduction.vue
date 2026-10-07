<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import AnimatedNumber from './AnimatedNumber.vue'

const roughStart = new Date('06/19/2021')
const yearsProgramming = (Date.now() - roughStart.getTime()) / (1000 * 3600 * 24 * 365.25)

const githubContributions = ref(0)
const linesWrote = ref(0)

const counterUrl = 'https://raw.githubusercontent.com/noahrepublic/contribute-counter/main/'

// Live total (public + private) from GitHub's contribution calendar; fall back to the weekly counter.
axios
  .get<{ total: Record<string, number> }>('https://github-contributions-api.jogruber.de/v4/noahrepublic?y=all')
  .then((res) => Object.values(res.data.total).reduce((a, b) => a + b, 0))
  .catch(() => axios.get(counterUrl + 'contributions.txt').then((res) => Number(res.data)))
  .then((total) => (githubContributions.value = total))

axios.get(counterUrl + 'linesWrote.txt').then((res) => (linesWrote.value = Number(res.data)))
</script>

<template>
  <section id="intro" class="container">
    <div class="intro-text">
      <h1>
        Hi. I am,
        <span class="name">Noah Williams</span>
      </h1>
      <p>I'm a Canadian programmer who enjoys messing with computers</p>
    </div>

    <ul class="intro-stats">
      <li>
        <h3><AnimatedNumber :value="yearsProgramming" :decimals="1" /></h3>
        <p>years programming</p>
      </li>
      <li>
        <h3><AnimatedNumber :value="githubContributions" :decimals="1" compact /></h3>
        <p>contributions</p>
      </li>
      <li>
        <h3><AnimatedNumber :value="linesWrote" :decimals="1" compact /></h3>
        <p>lines committed</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
#intro {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  padding-top: 8rem;
  padding-bottom: 3rem;
}

h1 {
  font-size: clamp(1.4rem, 5vw, 3.75rem);
  line-height: 1.1;
}

.name {
  display: block;
  font-size: clamp(3rem, 12vw, 8.5rem);
  letter-spacing: -0.03em;
  white-space: nowrap;
}

.intro-text p {
  margin-top: 1.5rem;
  font-size: clamp(1.05rem, 2.5vw, 1.75rem);
  max-width: 34ch;
}

.intro-stats {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  text-align: right;
  flex-shrink: 0;
}

.intro-stats h3 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  line-height: 1;
}

.intro-stats p {
  font-size: 1.1rem;
  opacity: 0.6;
}

@media (max-width: 800px) {
  #intro {
    flex-direction: column;
    align-items: flex-start;
    padding-top: 6.5rem;
  }

  .intro-stats {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 2rem;
    text-align: left;
  }
}
</style>
