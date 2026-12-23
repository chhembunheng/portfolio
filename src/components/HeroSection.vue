<template>
  <section class="container hero">
    <p class="meta location"><span aria-hidden="true"></span>{{ profile.location }}</p>
    <h1>Chhem <span>Bunheng.</span></h1>
    <p class="role">{{ profile.role }}</p>
    <p class="description">I build backend systems for universities, from student enrollment and tuition payments to academic records and digital certificates.</p>
    <div class="hero-actions">
      <router-link to="/work" class="button">View selected work <span aria-hidden="true">↗</span></router-link>
      <router-link to="/resume" class="button button-outline">Read my résumé</router-link>
    </div>
  </section>
</template>

<script setup>
import { profile } from '../data/portfolio'
</script>

<style scoped>
.hero { padding-block: clamp(3.25rem, 7vw, 6.75rem); }
.location { display: flex; align-items: center; gap: .52rem; margin-bottom: 1.1rem; }
.location span { width: .45rem; height: .45rem; border-radius: 50%; background: var(--accent); }
h1 { color: var(--ink); font: 700 clamp(3.45rem, 8.1vw, 7.2rem)/.98 var(--font-sans); letter-spacing: -.06em; }
h1 span { display: inline-block; color: var(--accent); }
.role { margin-top: clamp(1.15rem, 2.65vw, 2rem); font-size: clamp(1.12rem, 2.1vw, 1.5rem); font-weight: 700; letter-spacing: -.035em; }
.description { margin-top: .45rem; max-width: 33rem; color: var(--muted); }
.hero-actions { display: flex; flex-wrap: wrap; gap: .62rem; margin-top: 1.4rem; }
@media (max-width: 540px) {
  h1 { font-size: clamp(3.1rem, 12vw, 5rem); }
}
</style>
