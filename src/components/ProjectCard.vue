<script setup lang="ts">
import { ref } from 'vue'
import AnimatedNumber from './AnimatedNumber.vue'

defineProps<{
  title: string
  description: string
  linkSrc: string
  imageSrc: string
  tag: string
  featured?: boolean
  stat?: { value: number; label: string; compact?: boolean }
}>()

const card = ref<HTMLElement | null>(null)

const onMove = (e: MouseEvent) => {
  const el = card.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${(0.5 - py) * 6}deg`)
  el.style.setProperty('--ry', `${(px - 0.5) * 6}deg`)
  el.style.setProperty('--mx', `${px * 100}%`)
  el.style.setProperty('--my', `${py * 100}%`)
}

const onLeave = () => {
  card.value?.style.setProperty('--rx', '0deg')
  card.value?.style.setProperty('--ry', '0deg')
}
</script>

<template>
  <a
    ref="card"
    :href="linkSrc"
    target="_blank"
    rel="noopener"
    class="card"
    :class="{ 'is-featured': featured }"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <div class="thumb">
      <img :src="imageSrc" :alt="title" loading="lazy" />
      <span class="tag">{{ tag }}</span>
    </div>
    <div class="body">
      <h3 class="title">
        {{ title }}
        <span class="arrow">↗</span>
      </h3>
      <p class="desc">{{ description }}</p>
      <p v-if="stat" class="stat">
        <span class="stat-value"><AnimatedNumber :value="stat.value" :compact="stat.compact" /></span>
        <span class="stat-label">{{ stat.label }}</span>
      </p>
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
  background: #fff;
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  overflow: hidden;
  transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.25s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.card:hover {
  border-color: #ccc;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.12);
}

.spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    260px circle at var(--mx) var(--my),
    rgba(255, 255, 255, 0.35),
    transparent 60%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}
.card:hover .spotlight {
  opacity: 1;
}

.thumb {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #f2f2f2;
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.card:hover .thumb img {
  transform: scale(1.06);
}

.tag {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
}

.body {
  padding: 1rem 1.2rem 1.25rem;
}

.title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 1.25rem;
}
.arrow {
  opacity: 0;
  transform: translate(-4px, 4px);
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.card:hover .arrow {
  opacity: 1;
  transform: translate(0, 0);
}

.desc {
  margin-top: 0.35rem;
  font-size: 0.95rem;
  opacity: 0.65;
}

/* Featured: image beside the text, stat called out */
.is-featured {
  flex-direction: row;
}
.is-featured .thumb {
  flex: 1.4;
  aspect-ratio: auto;
  min-height: 320px;
}
.is-featured .body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
}
.is-featured .title {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
}
.is-featured .desc {
  font-size: 1.05rem;
}

.stat {
  display: flex;
  flex-direction: column;
  margin-top: 0.75rem;
}
.stat-value {
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1;
  letter-spacing: -0.02em;
}
.stat-label {
  margin-top: 0.2rem;
  font-size: 0.85rem;
  opacity: 0.65;
}
.is-featured .stat {
  margin-top: 1.5rem;
}
.is-featured .stat-value {
  font-size: clamp(2.25rem, 5vw, 3.25rem);
}
.is-featured .stat-label {
  font-size: 1rem;
}

@media (max-width: 700px) {
  .is-featured {
    flex-direction: column;
  }
  .is-featured .thumb {
    aspect-ratio: 16 / 10;
    min-height: 0;
  }
  .is-featured .body {
    padding: 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .card,
  .thumb img {
    transform: none !important;
  }
}
</style>
