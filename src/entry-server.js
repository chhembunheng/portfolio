import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createPortfolioRouter } from './router/index.js'

export async function render(path) {
  const app = createSSRApp(App)
  const router = createPortfolioRouter()

  app.use(router)
  await router.push(path)
  await router.isReady()

  return renderToString(app)
}
