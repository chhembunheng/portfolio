<template>
  <div class="app">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <div class="route-progress" :class="{ active: isRouteLoading }" aria-hidden="true"></div>
    <NavBar />
    <main id="main-content" tabindex="-1">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
import { useRouteProgress } from './composables/useRouteProgress'

const { isRouteLoading } = useRouteProgress()
</script>

<style scoped>
.app { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }
.skip-link {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 10;
  padding: .65rem 1rem;
  color: var(--button-text);
  background: var(--primary);
  transform: translateY(-150%);
}
.skip-link:focus { transform: translateY(0); }
.route-progress {
  position: fixed;
  inset: 0 auto auto 0;
  z-index: 5;
  width: 100%;
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  opacity: 0;
  transition: opacity .18s, transform .35s;
}
.route-progress.active { opacity: 1; transform: scaleX(.75); }
.page-enter-active, .page-leave-active { transition: opacity .16s ease; }
.page-enter-from, .page-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .route-progress, .page-enter-active, .page-leave-active { transition: none; }
}
</style>
