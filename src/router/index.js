import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { pages } from '../seo.js'
import { caseStudyProjects } from '../data/portfolio.js'
import { startRouteProgress, finishRouteProgress } from '../composables/useRouteProgress'

const routes = [
  {
    path: pages.home.path,
    name: 'home',
    component: HomeView
  },
  {
    path: pages.skills.path,
    name: 'skills',
    component: () => import('../views/SkillsView.vue')
  },
  {
    path: pages.work.path,
    name: 'work',
    component: () => import('../views/WorkView.vue')
  },
  {
    path: pages.experience.path,
    name: 'experience',
    component: () => import('../views/ExperienceView.vue')
  },
  {
    path: pages.resume.path,
    name: 'resume',
    component: () => import('../views/ResumeView.vue')
  },
  {
    path: pages.contact.path,
    name: 'contact',
    component: () => import('../views/ContactView.vue')
  },
  ...caseStudyProjects.map(project => ({
    path: pages[project.caseStudy.slug].path,
    name: project.caseStudy.slug,
    component: () => import('../views/ProjectView.vue'),
    props: { project }
  }))
]

export function createPortfolioRouter() {
  const history = import.meta.env.SSR ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL)
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      return savedPosition ?? { top: 0 }
    }
  })

  if (!import.meta.env.SSR) {
    router.beforeEach((to, from) => {
      if (from.matched.length && to.fullPath !== from.fullPath) {
        startRouteProgress()
      }
    })
    router.afterEach(finishRouteProgress)
    router.onError(finishRouteProgress)
  }

  return router
}
