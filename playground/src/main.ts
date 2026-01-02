import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createApiClient } from '@scope/core'
import { createFramePlugin } from '@scope/frame'
import { createContentTemplatePlugin } from '@scope/content-template'
import App from './App.vue'
import { apiConfig } from './config/api-config'

console.log('[Playground] Starting application...')

const app = createApp(App)

// 1. Create API client with multi-service configuration
console.log('[Playground] Creating API client...')
const apiClient = createApiClient(apiConfig)

// 2. Create router (routes will be added by content packages)
console.log('[Playground] Creating router...')
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/'
    }
  ]
})

// 3. Install frame plugin (provides layout, theme, plugin registry)
console.log('[Playground] Installing frame plugin...')
app.use(createFramePlugin({
  apiClient,
  title: 'Vue3 Micro-Frontend Playground'
}))

// 4. Install content packages
console.log('[Playground] Installing content packages...')
app.use(createContentTemplatePlugin())

// 5. Add aggregated routes to router
console.log('[Playground] Aggregating routes from content packages...')
const framePlugin = app.config.globalProperties.$frame
const routes = framePlugin.routeRegistry.getAllRoutes()

console.log(`[Playground] Found ${routes.length} routes from content packages:`,
  routes.map(r => r.path))

routes.forEach(route => router.addRoute(route))

// 6. Install router
app.use(router)

// 7. Mount application
console.log('[Playground] Mounting application...')
app.mount('#app')

console.log('[Playground] Application mounted successfully!')
console.log('[Playground] Menu items:', framePlugin.menuRegistry.getAllMenuItems())
console.log('[Playground] Plugins:', framePlugin.pluginRegistry.getAllPlugins())
