import type { App, Component } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import type { MenuItem } from './menu'

export interface ContentPlugin {
  name: string
  version?: string
  menuItems?: MenuItem[]
  routes?: RouteRecordRaw[]
  components?: Record<string, Component>
  apiExtensions?: Record<string, any>
  install?: (app: App, context: PluginContext) => void
}

export interface PluginContext {
  menuRegistry: any
  routeRegistry: any
  componentRegistry: any
}

export interface ContentPluginMetadata {
  name: string
  version?: string
  installedAt: Date
  menuItemsCount: number
  routesCount: number
  componentsCount: number
}
