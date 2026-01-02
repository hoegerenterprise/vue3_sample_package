import type { App } from 'vue'
import { MenuRegistry } from './menu-registry'
import { RouteRegistry } from './route-registry'
import { ComponentRegistry } from './component-registry'
import type { ContentPlugin, ContentPluginMetadata } from '../types'

export class PluginRegistry {
  private plugins: Map<string, ContentPluginMetadata> = new Map()
  private menuRegistry: MenuRegistry
  private routeRegistry: RouteRegistry
  private componentRegistry: ComponentRegistry
  private app: App | null = null

  constructor(
    menuRegistry: MenuRegistry,
    routeRegistry: RouteRegistry,
    componentRegistry: ComponentRegistry
  ) {
    this.menuRegistry = menuRegistry
    this.routeRegistry = routeRegistry
    this.componentRegistry = componentRegistry
  }

  setApp(app: App): void {
    this.app = app
  }

  registerPlugin(plugin: ContentPlugin): void {
    if (!plugin.name) {
      throw new Error('Plugin name is required')
    }

    if (this.plugins.has(plugin.name)) {
      console.warn(`Plugin '${plugin.name}' is already registered. Skipping.`)
      return
    }

    const metadata: ContentPluginMetadata = {
      name: plugin.name,
      version: plugin.version,
      installedAt: new Date(),
      menuItemsCount: plugin.menuItems?.length || 0,
      routesCount: plugin.routes?.length || 0,
      componentsCount: plugin.components ? Object.keys(plugin.components).length : 0
    }

    if (plugin.menuItems) {
      this.menuRegistry.registerMenuItems(plugin.name, plugin.menuItems)
    }

    if (plugin.routes) {
      this.routeRegistry.registerRoutes(plugin.name, plugin.routes)
    }

    if (plugin.components) {
      Object.entries(plugin.components).forEach(([name, component]) => {
        this.componentRegistry.registerComponent(name, component)

        if (this.app) {
          this.app.component(name, component)
        }
      })
    }

    if (plugin.install && this.app) {
      plugin.install(this.app, {
        menuRegistry: this.menuRegistry,
        routeRegistry: this.routeRegistry,
        componentRegistry: this.componentRegistry
      })
    }

    this.plugins.set(plugin.name, metadata)

    console.log(`[PluginRegistry] Registered plugin: ${plugin.name}`, {
      menuItems: metadata.menuItemsCount,
      routes: metadata.routesCount,
      components: metadata.componentsCount
    })
  }

  getPlugin(name: string): ContentPluginMetadata | undefined {
    return this.plugins.get(name)
  }

  getAllPlugins(): ContentPluginMetadata[] {
    return Array.from(this.plugins.values())
  }

  hasPlugin(name: string): boolean {
    return this.plugins.has(name)
  }

  unregisterPlugin(name: string): boolean {
    const plugin = this.plugins.get(name)
    if (!plugin) {
      return false
    }

    this.menuRegistry.removeMenuItems(name)
    this.routeRegistry.removeRoutes(name)

    this.plugins.delete(name)

    console.log(`[PluginRegistry] Unregistered plugin: ${name}`)
    return true
  }

  clear(): void {
    this.plugins.clear()
    this.menuRegistry.clear()
    this.routeRegistry.clear()
    this.componentRegistry.clear()
  }

  getPluginCount(): number {
    return this.plugins.size
  }
}
