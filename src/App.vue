<script setup lang="ts">
import { RouterView } from 'vue-router'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import NavBar from './components/NavBar.vue'

const progress = ref(0)
const onScroll = () => {
  const h = document.documentElement
  const max = h.scrollHeight - h.clientHeight
  progress.value = max > 0 ? (h.scrollTop / max) * 100 : 0
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="aurora" aria-hidden="true">
    <span class="a1"></span>
    <span class="a2"></span>
    <span class="a3"></span>
  </div>
  <div class="grid-overlay" aria-hidden="true"></div>

  <div class="scroll-progress" :style="{ transform: `scaleX(${progress / 100})` }"></div>

  <NavBar />
  <RouterView v-slot="{ Component }">
    <transition name="page" mode="out-in">
      <component :is="Component" />
    </transition>
  </RouterView>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="mono">© {{ new Date().getFullYear() }} Noah Williams</span>
        <span class="footer-corp mono">NW GAMES PROGRAMMING</span>
      </div>
      <span class="mono footer-note">Built with Vue · Hosted on GitHub Pages</span>
    </div>
  </footer>
</template>

<style scoped>
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  z-index: 60;
  transform-origin: 0 50%;
  transform: scaleX(0);
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  box-shadow: 0 0 12px var(--accent);
}

.site-footer {
  border-top: 1px solid var(--border);
  margin-top: 7rem;
  padding-block: 2.25rem;
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  color: var(--faint);
  font-size: 0.85rem;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.footer-corp {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  color: var(--accent);
}

.footer-note {
  color: var(--faint);
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.35s var(--ease), transform 0.35s var(--ease);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
