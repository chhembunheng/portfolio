<template>
  <section class="container resume-page">
    <article class="resume-sheet" aria-labelledby="resume-name">
      <header class="resume-header">
        <div>
          <p class="meta">Résumé</p>
          <h1 id="resume-name">{{ profile.name }}</h1>
          <p class="resume-role">{{ profile.role }}</p>
          <ul class="resume-links">
            <li>{{ profile.location }}</li>
            <li><a :href="'mailto:' + profile.email">{{ profile.email }}</a></li>
            <li><a :href="profile.github">GitHub ↗</a></li>
            <li><a :href="profile.linkedin">LinkedIn ↗</a></li>
          </ul>
        </div>
        <img class="resume-photo" src="/profile.png" alt="Chhem Bunheng" width="682" height="1024">
      </header>

      <section class="resume-block">
        <h2>Professional summary</h2>
        <p>{{ profile.summary }}</p>
      </section>

      <section class="resume-block">
        <h2>Professional experience</h2>
        <p class="resume-company">{{ profile.company }}</p>
        <article v-for="role in roles" :key="role.title" class="resume-entry">
          <header>
            <h3>{{ role.title }}</h3>
            <span class="meta">{{ role.period }}</span>
          </header>
          <p>{{ role.summary }}</p>
          <ul>
            <li v-for="highlight in role.highlights" :key="highlight">{{ highlight }}</li>
          </ul>
        </article>
      </section>

      <section class="resume-block">
        <h2>Featured engineering project</h2>
        <article class="resume-entry">
          <header>
            <h3>{{ accountService.title }}</h3>
            <a :href="accountService.url" class="text-link">GitHub repository ↗</a>
          </header>
          <p>{{ accountService.description }}</p>
          <ul class="tags">
            <li v-for="tech in accountService.stack" :key="tech">{{ tech }}</li>
          </ul>
        </article>
      </section>

      <section class="resume-block">
        <h2>Education</h2>
        <p class="resume-company">{{ university }}</p>
        <article v-for="program in education" :key="program.title" class="resume-entry">
          <header>
            <h3>{{ program.title }}</h3>
            <span class="meta">{{ program.period }}</span>
          </header>
        </article>
      </section>

      <section class="resume-block">
        <h2>Technical skills</h2>
        <dl class="skills-list">
          <div v-for="group in skillGroups" :key="group.title">
            <dt>{{ group.title }}</dt>
            <dd>{{ group.items.join(', ') }}</dd>
          </div>
        </dl>
      </section>

      <section class="resume-block">
        <h2>Languages</h2>
        <dl class="languages">
          <div v-for="language in languages" :key="language.name">
            <dt>{{ language.name }}</dt>
            <dd>{{ language.level }}</dd>
          </div>
        </dl>
      </section>
    </article>
  </section>
</template>

<script setup>
import { accountService, education, languages, profile, roles, skillGroups, university } from '../data/portfolio'
</script>

<style scoped>
.resume-page { padding-block: clamp(1.5rem, 5vw, 4rem); }
.resume-sheet { width: min(100%, 940px); margin-inline: auto; padding: clamp(1.15rem, 5vw, 3.5rem); border: 1px solid var(--rule); background: var(--surface); }
.resume-header { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; column-gap: 1rem; }
.resume-header h1 { font: 700 clamp(2.6rem, 5.4vw, 4.25rem)/1 var(--font-heading); letter-spacing: -.05em; margin-top: .35rem; }
.resume-role { font-weight: 700; margin-top: .65rem; }
.resume-links { display: flex; flex-wrap: wrap; gap: .22rem .9rem; list-style: none; padding: 0; margin-top: .65rem; color: var(--muted); font-size: .88rem; overflow-wrap: anywhere; }
.resume-links a { text-decoration: underline; text-underline-offset: .2em; }
.resume-links a:hover { color: var(--accent); }
.resume-photo { width: clamp(62px, 10vw, 104px); height: auto; aspect-ratio: .81; object-fit: cover; object-position: center top; background: var(--surface-alt); border: 1px solid var(--rule); }
.resume-block { margin-top: 1.35rem; }
.resume-block h2 { padding-bottom: .28rem; margin-bottom: .55rem; border-bottom: 1px solid var(--ink); color: var(--ink); font: 600 .74rem var(--font-mono); letter-spacing: .07em; text-transform: uppercase; }
.resume-block p, .resume-block li, .resume-block dd { color: var(--muted); font-size: .92rem; }
.resume-company { font-weight: 700; }
.resume-entry { margin-top: .5rem; }
.resume-entry + .resume-entry { margin-top: .85rem; }
.resume-entry header { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: .12rem 1rem; }
.resume-entry h3, dt { font-size: .93rem; font-weight: 700; }
.resume-entry p, .resume-entry ul { margin-top: .3rem; }
.resume-entry ul:not(.tags) { padding-left: 1.1rem; }
.resume-entry li + li { margin-top: .18rem; }
.resume-entry .tags li { font-size: .75rem; margin: 0; }
.skills-list { display: grid; grid-template-columns: 1fr 1fr; gap: .55rem 1rem; }
.languages { display: flex; flex-wrap: wrap; gap: .45rem 1rem; }
.languages div { display: flex; align-items: baseline; gap: .35rem; }
@media (max-width: 550px) {
  .resume-header h1 { font-size: clamp(1.7rem, 6vw, 2.55rem); }
  .resume-header { column-gap: .5rem; }
  .resume-links { flex-direction: column; }
  .skills-list { grid-template-columns: 1fr; }
}
@media print {
  .resume-page, .resume-sheet { padding: 0; border: 0; }
  .resume-sheet { background: #fff; color: #111; }
  .resume-entry { break-inside: avoid; }
}
</style>
