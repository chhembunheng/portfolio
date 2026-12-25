<template>
  <section class="container page-section">
    <header class="page-heading">
      <h1>Experience</h1>
      <p>From developing Laravel modules to leading delivery for university platforms.</p>
    </header>

    <section class="experience-group" aria-label="Work experience">
      <div class="company">
        <h2>{{ profile.company }}</h2>
        <p class="meta">{{ profile.location }}</p>
      </div>
      <div>
        <article v-for="role in roles" :key="role.title" class="role">
          <header>
            <h3>{{ role.title }}</h3>
            <span class="meta">{{ role.period }}</span>
          </header>
          <p>{{ role.summary }}</p>
          <ul>
            <li v-for="highlight in role.highlights" :key="highlight">{{ highlight }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="experience-group education" aria-label="Education">
      <div class="company">
        <h2>Education</h2>
        <p class="meta">{{ university }}</p>
      </div>
      <div>
        <article v-for="program in education" :key="program.title" class="role">
          <header>
            <h3>{{ program.title }}</h3>
            <span class="meta">{{ program.period }}</span>
          </header>
        </article>
      </div>
    </section>
  </section>
</template>

<script setup>
import { education, profile, roles, university } from '../data/portfolio'
</script>

<style scoped>
.experience-group { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.5fr); gap: clamp(1rem, 5vw, 4rem); border-top: 1px solid var(--rule); }
.company { padding-block: 1.25rem; }
.company h2 { font: 650 clamp(1.35rem, 2.45vw, 1.95rem)/1.16 var(--font-heading); letter-spacing: -.045em; }
.company p { margin-top: .65rem; }
.role { padding-block: 1.25rem 1.65rem; border-bottom: 1px solid var(--rule); }
.role:last-child { border-bottom: none; }
.role header { display: flex; flex-wrap: wrap; gap: .25rem .85rem; align-items: baseline; justify-content: space-between; }
.role h3 { font-size: 1.15rem; }
.role p, .role ul { margin-top: .7rem; color: var(--muted); }
.role ul { padding-left: 1.15rem; }
.role li + li { margin-top: .35rem; }
.education { margin-top: 1.25rem; }
@media (max-width: 680px) {
  .experience-group { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .company { padding-bottom: .3rem; }
}
</style>
