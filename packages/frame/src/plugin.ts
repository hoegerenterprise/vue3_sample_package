import type { App } from 'vue'
import type { ApiClient } from '@scope/core'
import { API_CLIENT_KEY } from '@scope/core'
import { PluginRegistry } from './core/plugin-registry'
import { MenuRegistry } from './core/menu-registry'
import { RouteRegistry } from './core/route-registry'
import { ComponentRegistry } from './core/component-registry'
import { MENU_REGISTRY_KEY, ROUTE_REGISTRY_KEY } from './composables/useNavigation'
import { createVuetifyInstance, type VuetifyOptions } from './plugins/vuetify'

export interface FramePluginOptions {
  apiClient?: ApiClient
  vuetifyOptions?: VuetifyOptions
  title?: string
}

export function createFramePlugin(options: FramePluginOptions = {}) {
  return {
    install(app: App) {
      // 1. Create registries
      const menuRegistry = new MenuRegistry()
      const routeRegistry = new RouteRegistry()
      const componentRegistry = new ComponentRegistry()
      const pluginRegistry = new PluginRegistry(
        menuRegistry,
        routeRegistry,
        componentRegistry
      )

      pluginRegistry.setApp(app)

      // 2. Install Vuetify
      const vuetify = createVuetifyInstance(options.vuetifyOptions)
      app.use(vuetify)

      // 3. Provide registries
      app.provide(MENU_REGISTRY_KEY, menuRegistry)
      app.provide(ROUTE_REGISTRY_KEY, routeRegistry)

      // 4. Provide API client if configured
      if (options.apiClient) {
        app.provide(API_CLIENT_KEY, options.apiClient)
      }

      // 5. Expose frame utilities globally
      app.config.globalProperties.$frame = {
        registerContentPlugin: (plugin: any) => {
          pluginRegistry.registerPlugin(plugin)
        },
        menuRegistry,
        routeRegistry,
        componentRegistry,
        pluginRegistry
      }

      console.log('[Frame Plugin] Installed successfully', {
        hasApiClient: !!options.apiClient,
        registries: {
          menu: true,
          route: true,
          component: true,
          plugin: true
        }
      })
    }
  }
}

// TypeScript declaration for global properties
declare module '@vue/runtime-core' {
  export interface ComponentCustomProperties {
    $frame: {
      registerContentPlugin: (plugin: any) => void
      menuRegistry: MenuRegistry
      routeRegistry: RouteRegistry
      componentRegistry: ComponentRegistry
      pluginRegistry: PluginRegistry
    }
  }
}
