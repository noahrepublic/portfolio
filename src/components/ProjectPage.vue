<script setup lang="ts">
import ProjectCard from './ProjectCard.vue'

const featured = {
  title: 'Volleyball Legends',
  description: 'One of the two original programmers. I created and maintain the game as a Senior Programmer at Serunite.',
  imageSrc: 'https://i.imgur.com/xK5Mu6H.png',
  tag: 'Roblox · Lua',
  linkSrc: 'https://www.roblox.com/games/73956553001240/Volleyball-Legends',
  stat: { value: 435775, label: 'peak concurrent players' },
}

const projects = [
  {
    title: 'vbl.gg',
    description: 'A website for Volleyball Legends. I built the backend and the analytics tracking behind its live stats page.',
    imageSrc: import.meta.env.BASE_URL + 'vbl-gg.jpg',
    tag: 'Web · Backend',
    linkSrc: 'https://www.vbl.gg/statistics',
    stat: { value: 525225, compact: true, label: 'events tracked per day, ~900K on weekends' },
  },
  {
    title: 'Draw Tower Race',
    description: 'A game I created under the employer Serunite.',
    imageSrc: 'https://i.imgur.com/fPYFkiE.png',
    tag: 'Roblox · Lua',
    linkSrc: 'https://www.roblox.com/games/18756924020/Draw-Tower-Race',
    stat: { value: 7429, label: 'peak concurrent players' },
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
  <section id="work" class="container">
    <h2>Projects</h2>

    <div class="grid">
      <ProjectCard
        class="featured"
        featured
        :title="featured.title"
        :description="featured.description"
        :imageSrc="featured.imageSrc"
        :tag="featured.tag"
        :linkSrc="featured.linkSrc"
        :stat="featured.stat"
      />
      <ProjectCard
        v-for="project in projects"
        :key="project.linkSrc"
        :title="project.title"
        :description="project.description"
        :imageSrc="project.imageSrc"
        :tag="project.tag"
        :linkSrc="project.linkSrc"
        :stat="project.stat"
      />
    </div>
  </section>
</template>

<style scoped>
#work {
  padding-top: 3rem;
  padding-bottom: 2rem;
}

h2 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  margin-bottom: 1.5rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.featured {
  grid-column: 1 / -1;
}
</style>
