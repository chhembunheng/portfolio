<template>
  <section class="container page-section">
    <header v-if="featured" class="section-heading">
      <h2>Selected work</h2>
      <router-link to="/work" class="text-link">All projects <span aria-hidden="true">↗</span></router-link>
    </header>
    <header v-else class="page-heading">
      <h1>Selected work</h1>
      <p>University platforms, backend APIs, and developer tools.</p>
    </header>

    <div class="projects-grid">
      <article v-for="project in visibleProjects" :key="project.title" class="project-card">
        <p class="meta">{{ project.category }}</p>
        <h3 v-if="featured">{{ project.title }}</h3>
        <h2 v-else>{{ project.title }}</h2>
        <p class="project-description">{{ project.description }}</p>
        <ul class="tags" aria-label="Technologies">
          <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
        </ul>
        <a v-if="project.url" :href="project.url" class="text-link project-link">View repository <span aria-hidden="true">↗</span></a>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { projects } from '../data/portfolio'

const props = defineProps({ featured: Boolean })
const visibleProjects = computed(() => props.featured ? projects.slice(0, 2) : projects)
</script>

<style scoped>
.projects-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; }
.project-card { display: flex; flex-direction: column; gap: .85rem; padding: clamp(1.15rem, 3vw, 2.25rem); border: 1px solid var(--rule); background: var(--surface); }
.project-card:first-child { background: var(--surface-alt); }
.project-card h2, .project-card h3 { font: 650 clamp(1.55rem, 2.75vw, 2.45rem)/1.1 var(--font-sans); letter-spacing: -.055em; }
.project-description { color: var(--muted); max-width: 37rem; }
.project-link { align-self: flex-start; margin-top: auto; }
@media (max-width: 690px) {
  .projects-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
