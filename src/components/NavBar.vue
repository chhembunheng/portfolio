<template>
  <header class="site-header">
    <div class="container nav-inner">
      <router-link to="/" class="brand" aria-label="Chhem Bunheng home" @click="menuOpen = false">
        <span class="brand-logo" aria-hidden="true"></span>
        <span>Chhem Bunheng</span>
      </router-link>

      <nav id="portfolio-navigation" :class="{ open: menuOpen }" aria-label="Main navigation">
        <router-link v-for="item in items" :key="item.path" :to="item.path" @click="menuOpen = false">{{ item.label }}</router-link>
      </nav>

      <div class="nav-actions">
        <button
          class="icon-button theme-button"
          type="button"
          :aria-label="theme === 'dark' ? 'Use light theme' : 'Use dark theme'"
          @click="toggleTheme"
        >
          <component :is="theme === 'dark' ? Sun : Moon" :size="20" aria-hidden="true" focusable="false" />
        </button>
        <router-link to="/resume" class="button button-outline resume-nav" @click="menuOpen = false">Résumé <span aria-hidden="true">↗</span></router-link>
        <button class="icon-button menu-button" type="button" :aria-expanded="menuOpen" aria-controls="portfolio-navigation" @click="menuOpen = !menuOpen">
          {{ menuOpen ? 'Close' : 'Menu' }}
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { Moon, Sun } from '@lucide/vue'
import { ref } from 'vue'
import { useTheme } from '../composables/useTheme'

const menuOpen = ref(false)
const { theme, toggleTheme } = useTheme()
const items = [
  { label: 'Work', path: '/work' },
  { label: 'Experience', path: '/experience' },
  { label: 'Skills', path: '/skills' },
  { label: 'Contact', path: '/contact' }
]
</script>

<style scoped>
.site-header { border-bottom: 1px solid var(--rule); position: relative; z-index: 2; }
.nav-inner { min-height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.brand { display: inline-flex; align-items: center; gap: .65rem; font-size: .95rem; font-weight: 700; white-space: nowrap; }
.brand-logo { display: block; width: 36px; height: 36px; flex-shrink: 0; border-radius: .4rem; background: var(--primary); mask: url('/favicon.png') center / contain no-repeat; mask-mode: luminance; }
nav, .nav-actions { display: flex; align-items: center; gap: clamp(.75rem, 2vw, 1.8rem); }
nav a { color: var(--muted); font-size: .87rem; font-weight: 600; }
nav a:hover, nav a.router-link-active { color: var(--accent); }
.nav-actions { gap: .55rem; }
.icon-button { display: grid; place-items: center; padding: .35rem; min-inline-size: 2.35rem; min-block-size: 2.35rem; border: 1px solid transparent; border-radius: .4rem; background: transparent; cursor: pointer; }
.icon-button:hover { border-color: var(--rule); }
.theme-button { min-inline-size: 2.4rem; min-block-size: 2.4rem; border-color: var(--rule); }
.theme-button:hover { border-color: var(--primary); background: var(--surface-alt); }
.resume-nav { min-height: 2.4rem; padding-inline: .75rem; }
.resume-nav.router-link-active { border-color: var(--primary); }
.menu-button { display: none; }
@media (max-width: 780px) {
  .nav-inner { min-height: 64px; }
  nav { display: none; }
  nav.open { display: grid; gap: 0; position: absolute; top: 100%; inset-inline: 0; background: var(--surface); border-bottom: 1px solid var(--rule); padding: .5rem 1.125rem; }
  nav a { padding: .75rem; }
  .menu-button { display: grid; font-size: .8rem; }
}
@media (max-width: 480px) {
  .brand > span:last-child { display: none; }
}
</style>
