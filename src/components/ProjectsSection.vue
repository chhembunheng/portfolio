<template>
  <section class="container page-section" :class="{ 'featured-projects': featured }">
    <header v-if="featured" class="section-heading">
      <h2>Selected work</h2>
      <router-link to="/work" class="text-link">All projects <span aria-hidden="true">↗</span></router-link>
    </header>
    <header v-else class="page-heading">
      <h1>Selected work</h1>
      <p>University platforms, backend APIs, and developer tools.</p>
    </header>

    <div v-for="group in visibleGroups" :key="group.title" class="project-group">
      <h2 v-if="group.title" class="project-group-heading">{{ group.title }}</h2>
      <div class="projects-grid">
        <article v-for="project in group.projects" :key="project.title" class="project-card">
          <p class="meta"><span v-if="featured && project.company">{{ project.company }} · </span>{{ project.category }}</p>
          <h3>{{ project.title }}</h3>
          <p class="project-description">{{ project.description }}</p>
          <ul class="tags" aria-label="Technologies">
            <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
          </ul>
          <div v-if="project.caseStudy || project.url" class="project-links">
            <router-link v-if="project.caseStudy" :to="{ name: project.caseStudy.slug }" class="text-link" :aria-label="'Read ' + project.title + ' case study'">
              Read case study <span aria-hidden="true">↗</span>
            </router-link>
            <a v-if="project.url" :href="project.url" class="text-link">View repository <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { projects } from '../data/portfolio'

const props = defineProps({ featured: Boolean })
const projectGroups = [
  { title: 'WINTECH', projects: projects.filter(project => project.company === 'WINTECH') },
  { title: 'Other projects', projects: projects.filter(project => !project.company) }
]
const visibleGroups = computed(() => props.featured
  ? [{ title: '', projects: projects.slice(0, 2) }]
  : projectGroups)
</script>

<style scoped>
.featured-projects { padding-block: clamp(2.75rem, 5vw, 4.5rem); }
.project-group + .project-group { margin-top: clamp(2rem, 5vw, 3.5rem); }
.project-group-heading { margin-bottom: .85rem; font: 650 clamp(1.35rem, 2.3vw, 1.95rem)/1.15 var(--font-heading); letter-spacing: -.045em; }
.projects-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; }
.project-card { display: flex; flex-direction: column; gap: .85rem; padding: clamp(1.15rem, 2.5vw, 1.8rem); border: 1px solid var(--rule); border-radius: .7rem; background: var(--surface); }
.project-card h3 { font: 650 clamp(1.45rem, 2.2vw, 1.95rem)/1.1 var(--font-heading); letter-spacing: -.055em; }
.project-description { color: var(--muted); max-width: 37rem; }
.project-links { display: flex; flex-wrap: wrap; align-items: center; gap: .7rem 1rem; margin-top: auto; }
@media (max-width: 690px) {
  .projects-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
