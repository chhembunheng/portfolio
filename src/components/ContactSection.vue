<template>
  <section class="container page-section">
    <header class="page-heading">
      <h1>Get in touch</h1>
      <p>Reach out about backend development, education platforms, or open-source work.</p>
    </header>
    <div class="contact-card">
      <div>
        <p class="meta">Email</p>
        <a class="email" :href="'mailto:' + profile.email">{{ profile.email }}</a>
      </div>
      <div class="contact-links">
        <p>{{ profile.location }}</p>
        <a class="text-link" :href="profile.github">GitHub ↗</a>
        <a class="text-link" :href="profile.linkedin">LinkedIn ↗</a>
        <a class="text-link" :href="profile.telegram">Telegram ↗</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from '../data/portfolio'
</script>

<style scoped>
.contact-card { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1.5rem 3rem; background: var(--surface-alt); border: 1px solid var(--rule); padding: clamp(1rem, 4vw, 2.75rem); }
.contact-card > div { min-width: 0; }
.email { display: inline-block; font: 650 clamp(1.15rem, 3.35vw, 2.65rem)/1.15 var(--font-heading); letter-spacing: -.05em; margin-top: .4rem; overflow-wrap: anywhere; }
.email:hover { color: var(--accent); }
.contact-links { display: flex; align-content: start; flex-wrap: wrap; gap: .4rem 1.1rem; color: var(--muted); }
.contact-links p { flex-basis: 100%; }
</style>
