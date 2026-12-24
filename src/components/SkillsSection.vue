<template>
  <section class="container page-section skills-directory" aria-labelledby="skills-title">
    <header class="directory-heading">
      <h1 id="skills-title">Technical skills</h1>
      <p>The tools I use to build university platforms, backend APIs, and payment integrations.</p>
    </header>

    <div class="directory-toolbar">
      <div class="directory-search">
        <label class="directory-sr-only" for="skill-search">Search skills</label>
        <Search :size="17" aria-hidden="true" />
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

      <div class="directory-category">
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
          <li v-for="item in group.items" :key="item" class="directory-skill">
            <span v-if="logos[item]" class="directory-logo">
              <img :src="'/skill-logos/' + logos[item] + '.svg'" width="22" height="22" alt="" decoding="async" />
            </span>
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>

      <div v-if="visibleGroups.length === 0" class="directory-empty">
        <h2>No skills found</h2>
        <p>Try another search or browse all categories.</p>
        <Button type="button" variant="outline" @click="resetFilters">Reset filters</Button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Search } from '@lucide/vue'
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

const categories = [{ id: 'all', title: 'All categories' }, ...groups]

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
.skills-directory {
  max-width: 64rem;
  padding-block: clamp(2.4rem, 5.5vw, 4.5rem) 3.75rem;
}

.directory-heading { margin-bottom: 1.5rem; }

.directory-heading h1 {
  font: 700 clamp(2rem, 4.1vw, 3rem)/1.12 var(--font-sans);
  letter-spacing: -.045em;
}

.directory-heading p {
  max-width: 39rem;
  margin-top: .55rem;
  color: var(--muted);
}

.directory-toolbar {
  display: grid;
  grid-template-columns: minmax(0, 24rem) minmax(12.75rem, 15rem) minmax(4rem, 1fr);
  align-items: center;
  gap: .65rem;
  margin-bottom: 1.2rem;
}

.directory-search { position: relative; min-width: 0; }

.directory-search > svg {
  position: absolute;
  top: 50%;
  left: .75rem;
  color: var(--muted);
  pointer-events: none;
  transform: translateY(-50%);
}

.directory-search-input,
.directory-category :deep(.directory-select) {
  min-height: 2.75rem;
  background: var(--surface);
  color: var(--ink);
  font-family: inherit;
}

.directory-search-input { padding-left: 2.2rem; }

.directory-category :deep([data-slot='native-select-wrapper']) { width: 100%; }

.directory-result-count {
  justify-self: end;
  color: var(--muted);
  font-size: .82rem;
  font-variant-numeric: tabular-nums;
}

.directory-results { border-block: 1px solid var(--rule); }

.directory-group {
  display: grid;
  grid-template-columns: minmax(9rem, 13rem) minmax(0, 1fr);
  align-items: start;
  gap: .35rem 1.5rem;
  padding-block: 1rem;
}

.directory-group + .directory-group { border-top: 1px solid var(--rule); }

.directory-group h2,
.directory-empty h2 {
  color: var(--ink);
  font: 640 1.075rem/1.35 var(--font-sans);
  letter-spacing: -.02em;
}

.directory-group h2 { margin-block: .29rem 0; }

.directory-skills {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .4rem .85rem;
  padding: 0;
  list-style: none;
}

.directory-skill {
  display: flex;
  align-items: center;
  gap: .5rem;
  min-width: 0;
  min-height: 2rem;
  color: var(--ink);
  font-size: .9rem;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.directory-logo {
  display: grid;
  flex: 0 0 1.875rem;
  place-items: center;
  width: 1.875rem;
  height: 1.875rem;
  border: 1px solid #e1e6f0;
  border-radius: .3rem;
  background: #fff;
}

.directory-logo img { object-fit: contain; }

.directory-empty {
  padding-block: 2rem;
}

.directory-empty p {
  margin-block: .45rem .85rem;
  color: var(--muted);
}

.directory-empty button { min-height: 2.75rem; }

.directory-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (max-width: 740px) {
  .directory-group { grid-template-columns: minmax(0, 1fr); }
  .directory-group h2 { margin-block: 0 .25rem; }
}

@media (max-width: 600px) {
  .directory-toolbar { grid-template-columns: minmax(0, 1fr) auto; }
  .directory-search { grid-column: 1 / -1; }
  .directory-skills { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .directory-category :deep(.directory-select) { font-size: 1rem; }
}
</style>
