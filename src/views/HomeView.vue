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
import { metrics } from '../data/portfolio'
</script>

<style scoped>
.impact-strip { display: grid; grid-template-columns: repeat(3, 1fr); border-block: 1px solid var(--rule); }
.impact-strip div { display: flex; flex-direction: column; padding: 1.05rem clamp(.8rem, 3vw, 2.85rem) 1.1rem; border-inline-start: 1px solid var(--rule); }
.impact-strip div:first-child { border-inline-start: none; padding-inline-start: 0; }
dd { order: -1; font: 650 clamp(1.8rem, 3.6vw, 3.2rem)/1 var(--font-sans); letter-spacing: -.05em; }
dt { color: var(--muted); margin-top: .23rem; font-size: clamp(.72rem, 1.5vw, .9rem); }
.home-contact { background: var(--surface-alt); padding-block: 2rem; }
.home-contact .container { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; align-items: center; }
.home-contact h2 { font: 650 clamp(1.6rem, 3.3vw, 2.7rem)/1.1 var(--font-sans); letter-spacing: -.05em; }
@media (max-width: 420px) {
  .impact-strip div { padding-inline: .5rem; }
  .impact-strip dd { font-size: 1.58rem; }
}
</style>
