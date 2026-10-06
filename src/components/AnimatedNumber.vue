<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    decimals?: number
    compact?: boolean
    duration?: number
  }>(),
  { decimals: 0, compact: false, duration: 1600 }
)

const display = ref('0')
const el = ref<HTMLElement | null>(null)
let started = false
let raf = 0

const format = (n: number) =>
  props.compact
    ? Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: props.decimals,
      }).format(n)
    : n.toLocaleString('en-US', {
        minimumFractionDigits: props.decimals,
        maximumFractionDigits: props.decimals,
      })

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

const run = () => {
  cancelAnimationFrame(raf)
  const target = Number(props.value) || 0
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    display.value = format(target)
    return
  }
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min((now - start) / props.duration, 1)
    display.value = format(target * easeOutExpo(t))
    if (t < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

const begin = () => {
  started = true
  run()
}

// Count up once the number scrolls into view.
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !el.value) return begin()
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        begin()
        io.disconnect()
      }
    },
    { threshold: 0.4 }
  )
  io.observe(el.value)
})

// Re-run when async data arrives after the element is already visible.
watch(
  () => props.value,
  () => {
    if (started) run()
  }
)

onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template>
  <span ref="el">{{ display }}</span>
</template>
