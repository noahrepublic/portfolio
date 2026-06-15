<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import axios from 'axios'
import AnimatedNumber from './AnimatedNumber.vue'

const roughStart = new Date('06/19/2021')
const now = new Date()
const programmingSince =
  (now.getTime() - roughStart.getTime()) / (1000 * 3600 * 24 * 365.25)

const timeProgramming = Number(programmingSince.toFixed(1))
const githubContributions = ref(0)
const linesWrote = ref(0)

axios
  .get('https://raw.githubusercontent.com/noahrepublic/contribute-counter/main/contributions.txt')
  .then((r) => (githubContributions.value = Number(r.data)))
  .catch(() => {})

axios
  .get('https://raw.githubusercontent.com/noahrepublic/contribute-counter/main/linesWrote.txt')
  .then((r) => (linesWrote.value = Number(r.data)))
  .catch(() => {})

// rotating role word
const roles = ['games', 'systems', 'tools', 'libraries', 'experiences']
const roleIndex = ref(0)
let timer = 0
onMounted(() => {
  timer = window.setInterval(() => {
    roleIndex.value = (roleIndex.value + 1) % roles.length
  }, 2200)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="hero container">
    <div class="badge reveal" style="animation-delay: 0.05s">
      <span class="badge-dot"></span>
      <span class="mono">NW Games Programming</span>
      <span class="badge-sep">·</span>
      <span class="badge-role">Independent Contractor</span>
    </div>

    <h1 class="hero-title reveal" style="animation-delay: 0.12s">
      Hi, I'm <span class="grad">Noah Williams</span>.
    </h1>

    <p class="hero-role reveal" style="animation-delay: 0.18s">
      I build
      <span class="role-track">
        <transition name="roll" mode="out-in">
          <span :key="roleIndex" class="role-word">{{ roles[roleIndex] }}</span>
        </transition>
      </span>
    </p>

    <p class="hero-sub reveal" style="animation-delay: 0.24s">
      A Canadian programmer who enjoys messing with computers — shipping Roblox
      games, libraries, and tools. Mostly found deep in
      <span class="mono accent">Lua</span> and the web.
    </p>

    <div class="hero-actions reveal" style="animation-delay: 0.32s">
      <a href="#work" class="btn btn-primary">View my work</a>
      <RouterLink to="/socials" class="btn btn-ghost">Get in touch</RouterLink>
    </div>

    <div class="stats reveal" style="animation-delay: 0.4s">
      <div class="stat">
        <span class="stat-num">
          <AnimatedNumber :value="timeProgramming" :decimals="1" />
        </span>
        <span class="stat-label">years programming</span>
      </div>
      <div class="stat">
        <span class="stat-num">
          <AnimatedNumber :value="githubContributions" compact />
        </span>
        <span class="stat-label">public contributions</span>
      </div>
      <div class="stat">
        <span class="stat-num">
          <AnimatedNumber :value="linesWrote" compact />
        </span>
        <span class="stat-label">lines committed</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-top: clamp(7.5rem, 17vh, 12rem);
  padding-bottom: 2rem;
  max-width: 900px;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.8rem;
  color: var(--muted);
  border: 1px solid var(--border);
  background: rgba(21, 21, 29, 0.6);
  backdrop-filter: blur(8px);
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  margin-bottom: 1.9rem;
  white-space: nowrap;
  max-width: 100%;
}

@media (max-width: 420px) {
  .badge {
    font-size: 0.72rem;
    gap: 0.45rem;
    padding: 0.4rem 0.8rem;
  }
}
.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  box-shadow: 0 0 0 0 rgba(124, 140, 255, 0.6);
  animation: ping 2.4s var(--ease) infinite;
}
@keyframes ping {
  0% { box-shadow: 0 0 0 0 rgba(124, 140, 255, 0.5); }
  70% { box-shadow: 0 0 0 7px rgba(124, 140, 255, 0); }
  100% { box-shadow: 0 0 0 0 rgba(124, 140, 255, 0); }
}
.badge-sep {
  color: var(--faint);
}
.badge-role {
  color: var(--text);
}

.hero-title {
  font-size: clamp(2.7rem, 8.5vw, 5.4rem);
  font-weight: 800;
  line-height: 1.0;
  letter-spacing: -0.045em;
  margin-bottom: 0.9rem;
}

.grad {
  background: linear-gradient(
    100deg,
    var(--accent) 0%,
    var(--accent-2) 35%,
    #8fd6ff 55%,
    var(--accent-2) 75%,
    var(--accent) 100%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 6s linear infinite;
}

.hero-role {
  font-size: clamp(1.3rem, 4vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--muted);
  margin-bottom: 1.6rem;
  display: flex;
  align-items: baseline;
  gap: 0.5ch;
}
.role-track {
  position: relative;
  display: inline-block;
}
.role-word {
  display: inline-block;
  background: linear-gradient(120deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.roll-enter-active,
.roll-leave-active {
  transition: opacity 0.35s var(--ease), transform 0.35s var(--ease);
}
.roll-enter-from {
  opacity: 0;
  transform: translateY(0.5em);
}
.roll-leave-to {
  opacity: 0;
  transform: translateY(-0.5em);
}

.hero-sub {
  font-size: clamp(1.05rem, 2.4vw, 1.3rem);
  color: var(--muted);
  max-width: 42ch;
  margin-bottom: 2.25rem;
}
.accent {
  color: var(--accent);
}

.hero-actions {
  display: flex;
  gap: 0.9rem;
  flex-wrap: wrap;
  margin-bottom: 3.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.6rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.95rem;
  transition: transform 0.2s var(--ease), box-shadow 0.25s var(--ease),
    background 0.2s var(--ease), border-color 0.2s var(--ease);
}
.btn:hover {
  transform: translateY(-2px);
}
.btn-primary {
  background: linear-gradient(120deg, var(--accent), var(--accent-2));
  color: #0b0b0f;
  box-shadow: 0 8px 30px rgba(124, 140, 255, 0.3);
}
.btn-primary:hover {
  box-shadow: 0 14px 44px rgba(124, 140, 255, 0.5);
}
.btn-ghost {
  border: 1px solid var(--border-strong);
  color: var(--text);
}
.btn-ghost:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.stats {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(1.5rem, 6vw, 4rem);
  padding-top: 2.25rem;
  border-top: 1px solid var(--border);
}
.stat {
  display: flex;
  flex-direction: column;
}
.stat-num {
  font-size: clamp(1.8rem, 5vw, 2.6rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  font-family: var(--font-mono);
}
.stat-label {
  font-size: 0.85rem;
  color: var(--faint);
  margin-top: 0.15rem;
}
</style>
