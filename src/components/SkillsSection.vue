<template>
  <section class="container page-section skills-directory" aria-labelledby="skills-title">
    <header class="directory-heading">
      <div>
        <h1 id="skills-title">Skills &amp; technologies</h1>
        <p>The stack I use to build university platforms, backend APIs, and payment integrations.</p>
      </div>
      <router-link to="/work" class="text-link directory-work-link">
        View my work <ArrowUpRight :size="16" aria-hidden="true" />
      </router-link>
    </header>

    <div class="directory-shell">
      <aside class="directory-rail" aria-label="Skill categories">
        <p class="directory-rail-label">Categories</p>
        <div class="directory-category-list">
          <Button
            v-for="category in categories"
            :key="category.id"
            type="button"
            variant="ghost"
            class="directory-category-button"
            :aria-pressed="activeGroup === category.id"
            aria-controls="skill-results"
            @click="activeGroup = category.id"
          >
            <component :is="categoryIcons[category.id]" :size="18" aria-hidden="true" />
            <span>{{ category.title }}</span>
          </Button>
        </div>
      </aside>

      <div class="directory-content">
        <div class="directory-toolbar">
          <div class="directory-search">
            <label class="directory-sr-only" for="skill-search">Search skills</label>
            <Search :size="18" aria-hidden="true" />
            <Input
              id="skill-search"
              ref="searchField"
              v-model="query"
              type="search"
              placeholder="Search skills…"
              class="directory-search-input"
              autocomplete="off"
              aria-controls="skill-results"
            />
          </div>
          <div class="directory-mobile-filter">
            <label class="directory-sr-only" for="skill-category">Skill category</label>
            <NativeSelect id="skill-category" v-model="activeGroup" class="directory-select" aria-controls="skill-results">
              <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.title }}</option>
            </NativeSelect>
          </div>
          <p class="directory-result-count" role="status">{{ resultCount }} {{ resultCount === 1 ? 'skill' : 'skills' }}</p>
        </div>

        <div id="skill-results" class="directory-results">
          <section
            v-for="group in visibleGroups"
            :key="group.id"
            :aria-labelledby="group.id + '-title'"
            class="directory-group"
          >
            <h2 :id="group.id + '-title'">{{ group.title }}</h2>
            <ul class="directory-skills" role="list">
              <li v-for="item in group.items" :key="item" class="directory-skill" :class="{ 'directory-skill--logo': logos[item] }">
                <span v-if="logos[item]" class="directory-logo">
                  <img :src="'/skill-logos/' + logos[item] + '.svg'" width="32" height="32" alt="" decoding="async" />
                </span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </section>

          <div v-if="visibleGroups.length === 0" class="directory-empty">
            <Search :size="26" aria-hidden="true" />
            <h2>No skills found</h2>
            <p>Try another search or browse all categories.</p>
            <Button type="button" variant="outline" @click="resetFilters">Reset filters</Button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ArrowUpRight, Blocks, Cable, Code2, Database, GitPullRequest, Layers3, Search, Server, Sparkles } from '@lucide/vue'
import { skillGroups } from '../data/portfolio'
import Button from './ui/button/Button.vue'
import Input from './ui/input/Input.vue'
import NativeSelect from './ui/native-select/NativeSelect.vue'
import './skills-utilities.css'

const webLanguages = new Set(['PHP', 'Java', 'JavaScript', 'HTML5', 'CSS3'])
const developmentSkills = skillGroups.filter(group => group.category === 'development').flatMap(group => group.items)
const groups = [
  { id: 'languages', title: 'Languages & web standards', items: developmentSkills.filter(item => webLanguages.has(item)) },
  { id: 'frameworks', title: 'Frameworks & runtimes', items: developmentSkills.filter(item => !webLanguages.has(item)) },
  ...skillGroups.filter(group => group.category !== 'development')
]

const categories = [{ id: 'all', title: 'All skills' }, ...groups]
const categoryIcons = {
  all: Layers3,
  languages: Code2,
  frameworks: Blocks,
  data: Database,
  infrastructure: Server,
  integrations: Cable,
  practices: GitPullRequest,
  ai: Sparkles
}

const logos = {
  PHP: 'php',
  Laravel: 'laravel',
  Java: 'java',
  'Spring Boot': 'spring',
  'Node.js': 'nodejs',
  Express: 'express',
  JavaScript: 'javascript',
  'Vue.js': 'vuejs',
  React: 'react',
  HTML5: 'html5',
  CSS3: 'css3',
  PostgreSQL: 'postgresql',
  MySQL: 'mysql',
  'Oracle Database': 'oracle',
  'SQL Server': 'microsoftsqlserver',
  Redis: 'redis',
  Ubuntu: 'ubuntu',
  Docker: 'docker',
  Nginx: 'nginx',
  Git: 'git',
  'GitHub Actions': 'githubactions',
  'GitLab CI': 'gitlab',
  'OpenAI Codex': 'openai-codex',
  Claude: 'claude',
  'Google Antigravity': 'google-antigravity'
}
const activeGroup = ref('all')
const query = ref('')
const searchField = ref(null)
const visibleGroups = computed(() => {
  const search = query.value.trim().toLowerCase()
  const selected = activeGroup.value === 'all' ? groups : groups.filter(group => group.id === activeGroup.value)

  if (!search) return selected

  return selected.map(group => ({
    ...group,
    items: group.title.toLowerCase().includes(search)
      ? group.items
      : group.items.filter(item => item.toLowerCase().includes(search))
  })).filter(group => group.items.length > 0)
})
const resultCount = computed(() => visibleGroups.value.reduce((total, group) => total + group.items.length, 0))

function resetFilters() {
  activeGroup.value = 'all'
  query.value = ''
  searchField.value?.$el?.focus()
}
</script>

<style scoped>
.directory-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem 2rem;
  margin-bottom: clamp(1.65rem, 4vw, 2.75rem);
}

.directory-heading h1 {
  font: 700 clamp(2.55rem, 6vw, 5rem)/1.02 var(--font-sans);
  letter-spacing: -.065em;
  text-wrap: balance;
}

.directory-heading p {
  max-width: 33rem;
  margin-top: .8rem;
  color: var(--muted);
  font-size: clamp(.95rem, 1.35vw, 1.08rem);
}

.directory-work-link {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  min-height: 2.75rem;
  flex-shrink: 0;
}

.directory-shell {
  display: grid;
  grid-template-columns: 15.75rem minmax(0, 1fr);
  border: 1px solid var(--rule);
  border-radius: 1.15rem;
  background: var(--surface);
}

.directory-rail {
  padding: 1.7rem .85rem .85rem;
  border-radius: 1.1rem 0 0 1.1rem;
  background: linear-gradient(150deg, #253760, #111a30 27rem);
  color: #f2f5ff;
}

.directory-rail-label {
  margin-inline: .7rem;
  margin-bottom: .75rem;
  color: #ccd7f4;
  font-size: .75rem;
  font-weight: 660;
  letter-spacing: .055em;
  text-transform: uppercase;
}

.directory-category-list { display: grid; gap: .28rem; }

.directory-category-button {
  justify-content: start;
  width: 100%;
  min-height: 2.75rem;
  padding-inline: .62rem;
  border: 1px solid transparent;
  background: transparent;
  color: #e3e9fc;
  font-size: .82rem;
  text-align: left;
  white-space: normal;
}

.directory-category-button svg { color: #afc0f2; }
.directory-category-button:hover { background: #2e416b; color: #fff; }
.directory-category-button:focus-visible { outline-color: #a8bdff; }
.directory-category-button[aria-pressed='true'] {
  border-color: #607ab9;
  background: #3b5390;
  color: #fff;
  font-weight: 680;
}
.directory-category-button[aria-pressed='true'] svg { color: #fff; }

.directory-content { min-width: 0; }

.directory-toolbar {
  display: flex;
  align-items: center;
  gap: .85rem;
  padding: clamp(.9rem, 2vw, 1.2rem) clamp(1rem, 3vw, 1.8rem);
  border-bottom: 1px solid var(--rule);
}

.directory-search {
  position: relative;
  flex: 1;
  min-width: 0;
  max-width: 30rem;
}

.directory-search > svg {
  position: absolute;
  top: 50%;
  left: .75rem;
  color: var(--muted);
  pointer-events: none;
  transform: translateY(-50%);
}

.directory-search-input {
  min-height: 2.8rem;
  padding-left: 2.3rem;
  background: var(--canvas);
  color: var(--ink);
  font-family: inherit;
}

.directory-result-count {
  flex-shrink: 0;
  margin-left: auto;
  color: var(--muted);
  font-size: .83rem;
  font-variant-numeric: tabular-nums;
}

.directory-mobile-filter { display: none; }
.directory-results { padding-inline: clamp(1rem, 3vw, 1.8rem); }
.directory-group { padding-block: clamp(1.15rem, 2.8vw, 1.7rem); }
.directory-group + .directory-group { border-top: 1px solid var(--rule); }

.directory-group h2,
.directory-empty h2 {
  margin-bottom: .85rem;
  color: var(--ink);
  font: 650 clamp(1.16rem, 2vw, 1.55rem)/1.2 var(--font-sans);
  letter-spacing: -.035em;
}

.directory-skills {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 8.75rem), 1fr));
  gap: .6rem;
  padding: 0;
  list-style: none;
}

.directory-skill {
  display: flex;
  align-items: center;
  min-width: 0;
  min-height: 3.1rem;
  padding: .6rem .7rem;
  border: 1px solid var(--rule);
  border-radius: .65rem;
  background: var(--canvas);
  font-size: .85rem;
  font-weight: 620;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.directory-skill--logo {
  display: grid;
  justify-items: start;
  align-content: start;
  gap: .63rem;
  min-height: 6.2rem;
  padding: .7rem;
}

.directory-logo {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid #dbe2ef;
  border-radius: .6rem;
  background: #fff;
}

.directory-logo img { object-fit: contain; }

.directory-empty {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: .7rem;
  min-height: 16rem;
  padding: 2rem 1rem;
  color: var(--muted);
  text-align: center;
}

.directory-empty h2 { margin-bottom: 0; }
.directory-empty button { margin-top: .35rem; }

.directory-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 840px) {
  .directory-rail { display: none; }
  .directory-shell { display: block; }
  .directory-mobile-filter { display: block; }
  .directory-select {
    min-height: 2.8rem;
    background: var(--canvas);
    color: var(--ink);
    font-family: inherit;
  }
}

@media (max-width: 540px) {
  .directory-heading { flex-direction: column; align-items: start; gap: .25rem; }
  .directory-toolbar { display: grid; grid-template-columns: minmax(0, 1fr) auto; }
  .directory-search { grid-column: 1 / -1; max-width: none; }
  .directory-mobile-filter :deep([data-slot='native-select-wrapper']) { width: 100%; }
  .directory-skills { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
