import type { App } from 'vue'
import type { ContentPlugin } from '@scope/frame'
import { menuItems } from './config/menu-items'
import { routes } from './config/routes'

export interface ContentTemplateOptions {
  enabled?: boolean
}

export function createContentTemplatePlugin(
  options: ContentTemplateOptions = {}
): ContentPlugin & { install: (app: App) => void } {
  const plugin: ContentPlugin = {
    name: '@scope/content-template',
    version: '1.0.0',
    menuItems: options.enabled !== false ? menuItems : [],
    routes: options.enabled !== false ? routes : [],
  }

  return {
    ...plugin,
    install(app: App) {
      const frame = app.config.globalProperties.$frame

      if (!frame) {
        console.error(
          '[Content Template] Frame plugin not found. Make sure to install @scope/frame before content packages.'
        )
        return
      }

      frame.registerContentPlugin(plugin)

      console.log('[Content Template] Plugin installed successfully')
    }
  }
}
