<template>
  <article class="container page-section case-study">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li v-for="(crumb, index) in breadcrumbs" :key="crumb.name">
          <span v-if="index" class="breadcrumb-separator" aria-hidden="true">/</span>
          <span v-if="index === breadcrumbs.length - 1" aria-current="page">{{ crumb.label }}</span>
          <router-link v-else :to="{ name: crumb.name }">{{ crumb.label }}</router-link>
        </li>
      </ol>
    </nav>

    <header class="page-heading">
      <p class="meta case-category">{{ project.category }}</p>
      <h1>{{ project.title }}</h1>
      <p>{{ project.description }}</p>
      <p class="case-author">Case study by <router-link :to="{ name: 'home' }">{{ profile.name }}</router-link></p>
    </header>

    <div class="case-layout">
      <div class="case-content">
        <section v-for="section in project.caseStudy.sections" :key="section.heading" class="case-section">
          <h2>{{ section.heading }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </section>
      </div>

      <aside class="case-sidebar" aria-label="Project details">
        <h2>Technologies</h2>
        <ul class="tags" aria-label="Project technologies">
          <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
        </ul>
        <a v-if="project.url" :href="project.url" class="button">View source on GitHub <span aria-hidden="true">↗</span></a>
        <router-link :to="{ name: 'experience' }" class="text-link">Professional experience <span aria-hidden="true">↗</span></router-link>
        <router-link :to="{ name: 'skills' }" class="text-link">Technical skills <span aria-hidden="true">↗</span></router-link>
      </aside>
    </div>

    <section class="related-projects">
      <div class="section-heading">
        <h2>Related case studies</h2>
        <router-link :to="{ name: 'work' }" class="text-link">All projects <span aria-hidden="true">↗</span></router-link>
      </div>
      <div class="related-grid">
        <router-link v-for="related in relatedProjects" :key="related.caseStudy.slug" :to="{ name: related.caseStudy.slug }" class="related-card">
          <span class="meta">{{ related.category }}</span>
          <h3>{{ related.title }} <span aria-hidden="true">↗</span></h3>
          <p>{{ related.description }}</p>
        </router-link>
      </div>
    </section>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { caseStudyProjects, profile } from '../data/portfolio.js'
import { pageBreadcrumbs } from '../seo.js'

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

const breadcrumbs = computed(() => pageBreadcrumbs(props.project.caseStudy.slug))
const relatedProjects = computed(() => caseStudyProjects.filter(project => project.caseStudy.slug !== props.project.caseStudy.slug))
</script>

<style scoped>
.breadcrumbs { color: var(--muted); font-size: .86rem; margin-bottom: 2rem; }
.breadcrumbs ol { display: flex; flex-wrap: wrap; gap: .55rem; align-items: center; list-style: none; padding: 0; }
.breadcrumbs li { display: flex; align-items: center; gap: .55rem; }
.breadcrumbs a:hover, .case-author a:hover { color: var(--primary); text-decoration: underline; }
.breadcrumb-separator { color: var(--muted); }
.case-study .page-heading { max-width: 56rem; }
.case-category { margin: 0 0 .85rem; }
.case-author { font-size: .86rem; }
.case-author a { color: var(--primary); font-weight: 600; }
.case-layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(14rem, 18rem); gap: clamp(2rem, 6vw, 5.5rem); align-items: start; }
.case-section + .case-section { border-top: 1px solid var(--rule); margin-top: 2rem; padding-top: 2rem; }
.case-section h2 { font-size: clamp(1.45rem, 2.4vw, 1.95rem); letter-spacing: -.035em; line-height: 1.2; margin-bottom: .7rem; }
.case-section p { color: var(--muted); line-height: 1.75; }
.case-section p + p { margin-top: .85rem; }
.case-sidebar { display: flex; flex-direction: column; gap: 1rem; background: var(--surface); border: 1px solid var(--rule); border-radius: .7rem; padding: 1.3rem; }
.case-sidebar h2 { font-size: 1.15rem; margin: 0; }
.case-sidebar .button { align-self: stretch; }
.related-projects { margin-top: clamp(3rem, 6vw, 5rem); }
.related-projects .section-heading h2 { font-size: clamp(1.7rem, 3vw, 2.5rem); }
.related-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; }
.related-card { display: flex; flex-direction: column; gap: .65rem; padding: 1.25rem; background: var(--surface); border: 1px solid var(--rule); border-radius: .7rem; }
.related-card:hover { border-color: var(--primary); }
.related-card h3 { display: flex; justify-content: space-between; align-items: baseline; gap: .5rem; font-size: 1.25rem; letter-spacing: -.025em; }
.related-card h3 span { color: var(--primary); }
.related-card p { color: var(--muted); font-size: .9rem; }
@media (max-width: 760px) {
  .case-layout, .related-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
