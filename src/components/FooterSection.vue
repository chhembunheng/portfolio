<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© {{ new Date().getFullYear() }} {{ profile.name }}</p>
      <div>
        <a :href="profile.github" rel="me">GitHub</a>
        <a :href="profile.linkedin" rel="me">LinkedIn</a>
        <a :href="'mailto:' + profile.email">Email</a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { profile } from '../data/portfolio'
</script>

<style scoped>
.site-footer { border-top: 1px solid var(--rule); padding-block: 1.5rem; color: var(--muted); font-size: .86rem; }
.footer-inner, .footer-inner div { display: flex; justify-content: space-between; flex-wrap: wrap; gap: .8rem 1.2rem; }
a:hover { color: var(--accent); }
</style>
