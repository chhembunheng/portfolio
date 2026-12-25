<template>
  <section class="container hero">
    <div class="hero-content">
      <p class="meta location"><span aria-hidden="true"></span>{{ profile.location }}</p>
      <h1>Chhem <span>Bunheng.</span></h1>
      <p class="role">{{ profile.role }}</p>
      <p class="description">I’m {{ profile.givenName }}, a backend developer at WINTECH in Phnom Penh, Cambodia. I build university systems, REST APIs, tuition payment integrations, and digital academic certificates.</p>
      <p class="description">I build backend systems for universities, from student enrollment and tuition payments to academic records and digital certificates.</p>
      <div class="hero-actions">
        <router-link to="/work" class="button">View selected work <span aria-hidden="true">↗</span></router-link>
        <router-link to="/resume" class="button button-outline">Read my résumé</router-link>
      </div>
    </div>
    <div class="hero-illustration" aria-hidden="true"></div>
    <img class="hero-illustration hero-illustration-light" :src="deskIllustration" alt="" width="880" height="467" decoding="async" />
    <img class="hero-illustration hero-illustration-dark" :src="darkDeskIllustration" alt="" width="880" height="467" decoding="async" />
  </section>
</template>

<script setup>
import { profile } from '../data/portfolio'
import deskIllustration from '../assets/developer-desk.webp'
import darkDeskIllustration from '../assets/developer-desk-dark.webp'
</script>

<style scoped>
.hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .46fr); align-items: center; gap: clamp(1.5rem, 4vw, 3.75rem); padding-block: clamp(3.5rem, 6vw, 6rem); }
.hero-content { min-width: 0; }
.location { display: flex; align-items: center; gap: .52rem; margin-bottom: 1.1rem; text-transform: none; letter-spacing: 0; font: 500 .84rem/1.5 var(--font-sans); }
.location span { width: .45rem; height: .45rem; border-radius: 50%; background: var(--accent); }
h1 { color: var(--ink); font: 700 clamp(3rem, 5.7vw, 5.5rem)/1.02 var(--font-heading); letter-spacing: -.055em; }
h1 span { display: inline-block; color: var(--accent); }
.role { margin-top: clamp(.9rem, 1.8vw, 1.35rem); font-size: clamp(1.12rem, 2.1vw, 1.55rem); font-weight: 600; letter-spacing: -.025em; }
.description { margin-top: .65rem; max-width: 33rem; color: var(--muted); }
.hero-actions { display: flex; flex-wrap: wrap; gap: .62rem; margin-top: 1.55rem; }
.hero-illustration { width: 100%; max-width: 23rem; aspect-ratio: 880 / 467; justify-self: end; background: url('../assets/developer-desk.webp') center / contain no-repeat; }
:global([data-theme='dark'] .hero-illustration) { background-image: url('../assets/developer-desk-dark.webp'); }
.hero-illustration { width: 100%; max-width: 23rem; height: auto; justify-self: end; }
.hero-illustration-dark { display: none; }
:global([data-theme='dark'] .hero-illustration-light) { display: none; }
:global([data-theme='dark'] .hero-illustration-dark) { display: block; }
@media (max-width: 880px) {
  .hero { grid-template-columns: minmax(0, 1fr); gap: 2rem; }
  .hero-illustration { justify-self: start; max-width: 19rem; }
}
@media (max-width: 540px) {
  .hero { gap: 1.5rem; }
  h1 { font-size: clamp(2.65rem, 10.8vw, 4.5rem); }
  .hero-illustration { max-width: 15rem; justify-self: center; }
}
</style>
