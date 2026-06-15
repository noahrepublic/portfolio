import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

// Scroll-triggered reveal: v-reveal="delayMs"
app.directive('reveal', {
  mounted(el: HTMLElement, binding) {
    const delay = Number(binding.value) || 0
    el.classList.add('reveal-init')
    el.style.transitionDelay = `${delay}ms`

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('reveal-in')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('reveal-in')
            io.unobserve(el)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
  },
})

app.use(createPinia())
app.use(router)

app.mount('#app')
