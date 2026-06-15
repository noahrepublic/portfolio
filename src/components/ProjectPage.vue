<script setup lang="ts">
import ProjectCard from './ProjectCard.vue'

const projects = [
  {
    title: 'Volleyball Legends',
    description: 'A game I created & maintained under the employer Serunite. Peak CCU: 350K.',
    imageSrc: 'https://i.imgur.com/xK5Mu6H.png',
    tag: 'Roblox · Lua',
    linkSrc: 'https://www.roblox.com/games/73956553001240/Volleyball-Legends',
  },
  {
    title: 'Draw Tower Race',
    description: 'A game I created under the employer Serunite.',
    imageSrc: 'https://i.imgur.com/fPYFkiE.png',
    tag: 'Roblox · Lua',
    linkSrc: 'https://www.roblox.com/games/18756924020/Draw-Tower-Race',
  },
  {
    title: 'Drive and Crash',
    description: 'A game I created under the employer Serunite.',
    imageSrc: 'https://i.imgur.com/TPzRXyJ.png',
    tag: 'Roblox · Lua',
    linkSrc: 'https://www.roblox.com/games/18372257158/Drive-and-Crash-Into-People',
  },
  {
    title: 'Chromatic Sync',
    description: "3rd place in the Roblox Connect 2023 Game Jam, theme 'Parallelism'.",
    imageSrc: 'https://i.imgur.com/CnqbpMn.png',
    tag: 'Game Jam',
    linkSrc: 'https://www.roblox.com/games/14231965598/Chromatic-Sync',
  },
  {
    title: 'Total Chaos',
    description: "Roblox Connect 2024 Game Jam, theme 'Unexpected Development'.",
    imageSrc: 'https://i.imgur.com/09BJSJ8.png',
    tag: 'Game Jam',
    linkSrc: 'https://www.roblox.com/games/16127165234/Total-Chaos',
  },
  {
    title: 'DataKeep',
    description: "A Promise-based DataStore library in Lua, built on Roblox's DataStoreService.",
    imageSrc: 'https://i.imgur.com/u5nF2jN.png',
    tag: 'Open Source',
    linkSrc: 'https://noahrepublic.github.io/DataKeep/',
  },
  {
    title: 'This Website',
    description: 'Built with Vue & CSS, deployed with GitHub Pages.',
    imageSrc: 'https://i.imgur.com/92XUWY4.jpeg',
    tag: 'Vue · Web',
    linkSrc: 'https://github.com/noahrepublic/portfolio',
  },
]
</script>

<template>
  <section id="work" class="work container">
    <div class="work-head">
      <p class="work-eyebrow mono" v-reveal>Selected work</p>
      <h2 class="work-title" v-reveal="80">Things I've built &amp; shipped.</h2>
      <p class="work-sub" v-reveal="140">Games, libraries, and experiments — most are live and playable.</p>
    </div>

    <div class="grid">
      <ProjectCard
        v-for="(project, i) in projects"
        :key="project.linkSrc"
        :title="project.title"
        :description="project.description"
        :imageSrc="project.imageSrc"
        :tag="project.tag"
        :linkSrc="project.linkSrc"
        :index="i"
      />
    </div>
  </section>
</template>

<style scoped>
.work {
  padding-top: 4rem;
}

.work-head {
  margin-bottom: 2.5rem;
}

.work-eyebrow {
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.75rem;
}

.work-title {
  font-size: clamp(1.8rem, 5vw, 2.6rem);
  font-weight: 700;
  letter-spacing: -0.03em;
}

.work-sub {
  color: var(--muted);
  margin-top: 0.4rem;
  font-size: 1.05rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.5rem;
}
</style>
