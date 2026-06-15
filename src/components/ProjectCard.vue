<script setup lang="ts">
import { ref } from 'vue'

const { index = 0 } = defineProps<{
  title: string
  description: string
  linkSrc: string
  imageSrc: string
  tag: string
  index?: number
}>()

const card = ref<HTMLElement | null>(null)

const onMove = (e: MouseEvent) => {
  const el = card.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${(0.5 - py) * 8}deg`)
  el.style.setProperty('--ry', `${(px - 0.5) * 8}deg`)
  el.style.setProperty('--mx', `${px * 100}%`)
  el.style.setProperty('--my', `${py * 100}%`)
}

const onLeave = () => {
  const el = card.value
  if (!el) return
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}
</script>

<template>
  <a
    ref="card"
    :href="linkSrc"
    target="_blank"
    rel="noopener"
    class="card"
    v-reveal="index * 70"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <div class="thumb">
      <img :src="imageSrc" :alt="title" loading="lazy" />
      <span class="tag mono">{{ tag }}</span>
    </div>
    <div class="body">
      <h3 class="title">
        {{ title }}
        <span class="arrow">↗</span>
      </h3>
      <p class="desc">{{ description }}</p>
    </div>
    <span class="spotlight" aria-hidden="true"></span>
  </a>
</template>

<style scoped>
.card {
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transform-style: preserve-3d;
  transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.25s var(--ease), border-color 0.35s var(--ease),
    box-shadow 0.35s var(--ease);
}
.card:hover {
  border-color: var(--border-strong);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

.spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: var(--radius);
  background: radial-gradient(
    240px circle at var(--mx) var(--my),
    rgba(124, 140, 255, 0.16),
    transparent 60%
  );
  opacity: 0;
  transition: opacity 0.3s var(--ease);
}
.card:hover .spotlight {
  opacity: 1;
}

.thumb {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease);
}
.card:hover .thumb img {
  transform: scale(1.07);
}

.tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  font-size: 0.7rem;
  letter-spacing: 0.02em;
  padding: 0.3rem 0.6rem;
  border-radius: 999px;
  color: var(--text);
  background: rgba(11, 11, 15, 0.7);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border);
}

.body {
  position: relative;
  padding: 1.1rem 1.2rem 1.3rem;
  transform: translateZ(20px);
}

.title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.arrow {
  color: var(--accent);
  opacity: 0;
  transform: translate(-4px, 4px);
  transition: opacity 0.3s var(--ease), transform 0.3s var(--ease);
}
.card:hover .arrow {
  opacity: 1;
  transform: translate(0, 0);
}

.desc {
  margin-top: 0.4rem;
  color: var(--muted);
  font-size: 0.92rem;
  line-height: 1.5;
}
</style>
