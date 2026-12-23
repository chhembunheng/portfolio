import { createApp, createSSRApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPortfolioRouter } from './router/index.js'
import { updatePageMetadata } from './seo.js'

const container = document.getElementById('app')
const app = container.firstElementChild ? createSSRApp(App) : createApp(App)
const router = createPortfolioRouter()

router.afterEach((to, _from, failure) => {
  if (!failure) updatePageMetadata(to.name)
})

app.use(router)
router.isReady().then(() => app.mount(container))
