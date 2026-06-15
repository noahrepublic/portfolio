<script setup lang="ts">
import AnimatedNumber from './AnimatedNumber.vue'

const highlights = [
  { value: 350000, compact: true, suffix: '+', label: 'Peak concurrent players', note: 'Volleyball Legends' },
  { value: 5, suffix: '+', label: 'Titles shipped', note: 'Live on Roblox' },
  { value: 2, label: 'Game jams', note: 'incl. a 3rd-place finish' },
]

const skills = [
  'Lua', 'Luau', 'Roblox', 'TypeScript', 'JavaScript', 'Vue',
  'Node.js', 'Rojo', 'Git', 'CSS', 'DataStores', 'Game Systems',
]
</script>

<template>
  <section class="highlights container">
    <p class="eyebrow mono" v-reveal>By the numbers</p>
    <h2 class="h-title" v-reveal="80">A track record, not just a portfolio.</h2>

    <div class="cards">
      <div
        v-for="(h, i) in highlights"
        :key="h.label"
        class="hcard"
        v-reveal="120 + i * 90"
      >
        <span class="hnum">
          <AnimatedNumber
            :value="h.value"
            :compact="h.compact"
            :suffix="h.suffix"
          />
        </span>
        <span class="hlabel">{{ h.label }}</span>
        <span class="hnote mono">{{ h.note }}</span>
      </div>
    </div>

    <div class="marquee" v-reveal="200" aria-hidden="true">
      <div class="marquee-track">
        <span v-for="s in skills" :key="'a-' + s" class="chip mono">{{ s }}</span>
        <span v-for="s in skills" :key="'b-' + s" class="chip mono">{{ s }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.highlights {
  padding-top: 5rem;
}

.eyebrow {
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.75rem;
}

.h-title {
  font-size: clamp(1.7rem, 4.5vw, 2.6rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-bottom: 2.5rem;
  max-width: 22ch;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
  margin-bottom: 3.5rem;
}

.hcard {
  position: relative;
  padding: 2rem 1.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: linear-gradient(180deg, var(--surface), rgba(21, 21, 29, 0.4));
  overflow: hidden;
  transition: transform 0.35s var(--ease), border-color 0.35s var(--ease);
}
.hcard::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 60% at 50% 0%, var(--accent-soft), transparent 70%);
  opacity: 0;
  transition: opacity 0.4s var(--ease);
}
.hcard:hover {
  transform: translateY(-5px);
  border-color: var(--border-strong);
}
.hcard:hover::before {
  opacity: 1;
}

.hnum {
  position: relative;
  display: block;
  font-family: var(--font-mono);
  font-size: clamp(2.6rem, 7vw, 3.6rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  background: linear-gradient(120deg, #fff, var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hlabel {
  position: relative;
  display: block;
  margin-top: 0.75rem;
  font-weight: 600;
  font-size: 1.02rem;
}
.hnote {
  position: relative;
  display: block;
  margin-top: 0.2rem;
  font-size: 0.78rem;
  color: var(--faint);
}

/* skills marquee */
.marquee {
  position: relative;
  overflow: hidden;
  border-block: 1px solid var(--border);
  padding-block: 1.1rem;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.marquee-track {
  display: flex;
  gap: 0.85rem;
  width: max-content;
  animation: marquee 28s linear infinite;
}
.marquee:hover .marquee-track {
  animation-play-state: paused;
}
.chip {
  flex: none;
  padding: 0.5rem 1rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 0.85rem;
  color: var(--muted);
  background: var(--surface);
  transition: color 0.2s var(--ease), border-color 0.2s var(--ease);
}
.chip:hover {
  color: var(--text);
  border-color: var(--accent);
}
</style>
