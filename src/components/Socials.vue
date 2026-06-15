<script setup lang="ts">
const links = [
  {
    label: 'GitHub',
    handle: '@noahrepublic',
    desc: 'Open-source libraries, tools, and experiments.',
    href: 'https://github.com/noahrepublic',
    icon: 'M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z',
  },
  {
    label: 'Email',
    handle: 'noahdevelopsthings@gmail.com',
    desc: 'Best way to reach me directly.',
    href: 'mailto:noahdevelopsthings@gmail.com',
    icon: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z',
  },
]
</script>

<template>
  <section class="socials container">
    <header class="head">
      <p class="eyebrow mono" v-reveal>Get in touch</p>
      <h1 class="title" v-reveal="80">Let's connect.</h1>
      <p class="sub" v-reveal="150">
        I'm not taking on new commissions right now, but I'm always happy to
        talk shop, share what I'm building, or chat about the right opportunity.
        You can find me here:
      </p>
    </header>

    <div class="links">
      <a
        v-for="(l, i) in links"
        :key="l.href"
        :href="l.href"
        target="_blank"
        rel="noopener"
        class="link"
        v-reveal="180 + i * 90"
      >
        <span class="ic">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path :d="l.icon" />
          </svg>
        </span>
        <span class="meta">
          <span class="label">{{ l.label }}</span>
          <span class="handle mono">{{ l.handle }}</span>
          <span class="desc">{{ l.desc }}</span>
        </span>
        <span class="go">↗</span>
      </a>
    </div>

    <p class="corp mono" v-reveal="360">
      Operating as <span class="corp-name">NW Games Programming</span> · Independent Contractor
    </p>
  </section>
</template>

<style scoped>
.socials {
  padding-top: clamp(7.5rem, 18vh, 11rem);
  max-width: 760px;
}

.head {
  margin-bottom: 3rem;
}

.eyebrow {
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.85rem;
}

.title {
  font-size: clamp(2.6rem, 7vw, 4.2rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1.05;
}

.sub {
  margin-top: 1.1rem;
  color: var(--muted);
  font-size: 1.1rem;
  max-width: 52ch;
}

.links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.link {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  padding: 1.25rem 1.4rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: transform 0.3s var(--ease), border-color 0.3s var(--ease),
    background 0.3s var(--ease);
}
.link:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  background: var(--surface-2);
}

.ic {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  border-radius: 12px;
  color: var(--accent);
  background: var(--accent-soft);
}

.meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.label {
  font-weight: 600;
  font-size: 1.05rem;
}
.handle {
  font-size: 0.82rem;
  color: var(--accent);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.desc {
  font-size: 0.88rem;
  color: var(--muted);
  margin-top: 0.15rem;
}

.go {
  margin-left: auto;
  color: var(--faint);
  font-size: 1.2rem;
  transition: transform 0.3s var(--ease), color 0.3s var(--ease);
}
.link:hover .go {
  color: var(--accent);
  transform: translate(2px, -2px);
}

.corp {
  margin-top: 2.5rem;
  font-size: 0.8rem;
  color: var(--faint);
  letter-spacing: 0.04em;
}
.corp-name {
  color: var(--accent);
}
</style>
