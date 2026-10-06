<script setup lang="ts">
const links = [
  {
    label: 'GitHub',
    handle: '@noahrepublic',
    href: 'https://github.com/noahrepublic',
    icon: 'M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z',
  },
  {
    label: 'Email',
    handle: 'noahdevelopsthings@gmail.com',
    href: 'mailto:noahdevelopsthings@gmail.com',
    icon: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z',
  },
]
</script>

<template>
  <section id="socials" class="container">
    <h1>Socials</h1>
    <p class="sub">
      I'm not taking on new commissions right now, but I'm always happy to talk
      shop or chat about the right opportunity.
    </p>

    <div class="links">
      <a v-for="l in links" :key="l.href" :href="l.href" target="_blank" rel="noopener" class="link">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
          <path :d="l.icon" />
        </svg>
        <span class="meta">
          <span class="label">{{ l.label }}</span>
          <span class="handle">{{ l.handle }}</span>
        </span>
        <span class="go">↗</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
#socials {
  padding-top: 8rem;
  padding-bottom: 5rem;
  max-width: 720px;
}

h1 {
  font-size: clamp(2.5rem, 8vw, 4.5rem);
}

.sub {
  margin-top: 1rem;
  font-size: 1.15rem;
  opacity: 0.65;
  max-width: 50ch;
}

.links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2.5rem;
}

.link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 1.3rem;
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}
.link:hover {
  transform: translateY(-2px);
  border-color: #ccc;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
}

.meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.label {
  font-weight: bold;
  font-size: 1.1rem;
}
.handle {
  font-size: 0.9rem;
  opacity: 0.6;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.go {
  margin-left: auto;
  font-size: 1.2rem;
  opacity: 0.4;
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.link:hover .go {
  opacity: 1;
  transform: translate(2px, -2px);
}
</style>
