<template>
  <section class="container page-section">
    <header class="page-heading">
      <h1>Skills</h1>
      <p>The technologies and practices I use to build, deploy, and maintain backend systems.</p>
    </header>
    <div class="skills-grid">
      <article v-for="group in skillGroups" :key="group.title">
        <h2>{{ group.title }}</h2>
        <ul class="tags">
          <li v-for="item in group.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>

<script setup>
import { skillGroups } from '../data/portfolio'
</script>

<style scoped>
.skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 285px), 1fr)); gap: .8rem; }
article { padding: 1.4rem; border: 1px solid var(--rule); background: var(--surface); }
h2 { font: 650 1.35rem/1.2 var(--font-sans); letter-spacing: -.035em; margin-bottom: .95rem; }
</style>
