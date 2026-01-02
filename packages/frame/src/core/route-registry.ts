import type { RouteRecordRaw } from 'vue-router'

export class RouteRegistry {
  private routes: Map<string, RouteRecordRaw[]> = new Map()

  registerRoutes(pluginName: string, routes: RouteRecordRaw[]): void {
    if (!pluginName) {
      throw new Error('Plugin name is required for route registration')
    }
    this.routes.set(pluginName, routes)
  }

  getRoutesByPlugin(pluginName: string): RouteRecordRaw[] {
    return this.routes.get(pluginName) || []
  }

  getAllRoutes(): RouteRecordRaw[] {
    const allRoutes: RouteRecordRaw[] = []

    for (const routes of this.routes.values()) {
      allRoutes.push(...routes)
    }

    return allRoutes
  }

  removeRoutes(pluginName: string): boolean {
    return this.routes.delete(pluginName)
  }

  clear(): void {
    this.routes.clear()
  }

  getPluginCount(): number {
    return this.routes.size
  }

  getTotalRoutesCount(): number {
    let count = 0
    for (const routes of this.routes.values()) {
      count += routes.length
    }
    return count
  }

  hasRoute(path: string): boolean {
    for (const routes of this.routes.values()) {
      if (routes.some(route => route.path === path)) {
        return true
      }
    }
    return false
  }
}
