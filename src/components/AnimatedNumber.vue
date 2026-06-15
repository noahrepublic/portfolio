<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = withDefaults(
  defineProps<{
    value: number
    decimals?: number
    compact?: boolean
    prefix?: string
    suffix?: string
    duration?: number
  }>(),
  { decimals: 0, compact: false, prefix: '', suffix: '', duration: 1600 }
)

const display = ref('0')
const el = ref<HTMLElement | null>(null)
let started = false
let raf = 0

const format = (n: number) => {
  if (props.compact) {
    return Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(n)
  }
  return n.toFixed(props.decimals)
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

const run = () => {
  cancelAnimationFrame(raf)
  const target = props.value
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min((now - start) / props.duration, 1)
    display.value = format(target * easeOutExpo(t))
    if (t < 1) raf = requestAnimationFrame(tick)
    else display.value = format(target)
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !el.value) {
    started = true
    run()
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        started = true
        run()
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
  <span ref="el">{{ prefix }}{{ display }}{{ suffix }}</span>
</template>
