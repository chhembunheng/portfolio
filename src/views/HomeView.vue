<template>
  <div>
    <HeroSection />
    <dl class="container impact-strip" aria-label="Career highlights">
      <div v-for="metric in metrics" :key="metric.label">
        <dt>{{ metric.label }}</dt>
        <dd>{{ metric.value }}</dd>
      </div>
    </dl>
    <ProjectsSection featured />
    <section class="container about-section" aria-labelledby="about-heading">
      <img class="about-portrait" :src="profile.image" alt="Chhem Bunheng, backend developer and team lead in Phnom Penh, Cambodia" width="480" height="720" loading="lazy" decoding="async" />
      <div class="about-content">
        <h2 id="about-heading">About {{ profile.name }}</h2>
        <p>{{ profile.summary }}</p>
        <p>I specialize in backend development for education platforms and financial integrations. Explore my <router-link :to="{ name: 'experience' }" class="text-link">software development experience</router-link>, <router-link :to="{ name: 'skills' }" class="text-link">technical skills</router-link>, and <router-link :to="{ name: 'resume' }" class="text-link">professional résumé</router-link>.</p>
      </div>
    </section>
    <section class="home-contact">
      <div class="container">
        <h2>Want to talk about a project?</h2>
        <router-link to="/contact" class="button">Get in touch <span aria-hidden="true">↗</span></router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import HeroSection from '../components/HeroSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import { metrics, profile } from '../data/portfolio'
</script>

<style scoped>
.impact-strip { display: grid; grid-template-columns: repeat(3, 1fr); }
.impact-strip div { display: flex; flex-direction: column; padding: 1.05rem clamp(.8rem, 3vw, 2.85rem) 1.1rem; border-inline-start: 1px solid var(--rule); }
.impact-strip div:first-child { border-inline-start: none; padding-inline-start: 0; }
dd { order: -1; font: 650 clamp(1.8rem, 3.6vw, 3.2rem)/1 var(--font-heading); letter-spacing: -.05em; }
dt { color: var(--muted); margin-top: .23rem; font-size: clamp(.72rem, 1.5vw, .9rem); }
.about-section { display: grid; grid-template-columns: 10.5rem minmax(0, 1fr); gap: clamp(1.5rem, 4vw, 3rem); align-items: center; padding-block: 2.5rem clamp(3rem, 6vw, 4.75rem); border-top: 1px solid var(--rule); }
.about-portrait { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 35%; border-radius: .7rem; }
.about-content { max-width: 47rem; }
.about-content h2 { font-size: clamp(1.9rem, 4vw, 3.1rem); line-height: 1.15; letter-spacing: -.045em; margin-bottom: .8rem; }
.about-content p { color: var(--muted); line-height: 1.7; }
.about-content p + p { margin-top: .7rem; }
.about-content .text-link { font-size: inherit; }
@media (max-width: 600px) {
  .about-section { grid-template-columns: 1fr; }
  .about-portrait { width: 8rem; }
}
.home-contact { background: var(--surface-alt); padding-block: 2rem; }
.home-contact .container { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; align-items: center; }
.home-contact h2 { font: 650 clamp(1.6rem, 3.3vw, 2.7rem)/1.1 var(--font-heading); letter-spacing: -.05em; }
@media (max-width: 420px) {
  .impact-strip div { padding-inline: .5rem; }
  .impact-strip dd { font-size: 1.58rem; }
}
</style>
