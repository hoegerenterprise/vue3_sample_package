import { inject, computed } from 'vue'
import type { ComputedRef } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { MenuRegistry } from '../core/menu-registry'
import { RouteRegistry } from '../core/route-registry'
import type { MenuItem } from '../types'

export const MENU_REGISTRY_KEY = Symbol('menu-registry')
export const ROUTE_REGISTRY_KEY = Symbol('route-registry')

export function useNavigation() {
  const menuRegistry = inject<MenuRegistry>(MENU_REGISTRY_KEY)
  const routeRegistry = inject<RouteRegistry>(ROUTE_REGISTRY_KEY)

  if (!menuRegistry) {
    console.warn('Menu registry not found. Make sure frame plugin is installed.')
  }

  if (!routeRegistry) {
    console.warn('Route registry not found. Make sure frame plugin is installed.')
  }

  const menuItems: ComputedRef<MenuItem[]> = computed(() => {
    return menuRegistry?.getAllMenuItems() || []
  })

  const routes: ComputedRef<RouteRecordRaw[]> = computed(() => {
    return routeRegistry?.getAllRoutes() || []
  })

  return {
    menuItems,
    routes,
  }
}
