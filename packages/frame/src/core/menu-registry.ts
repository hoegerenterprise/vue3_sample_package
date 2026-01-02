import type { MenuItem } from '../types'

export class MenuRegistry {
  private menuItems: Map<string, MenuItem[]> = new Map()

  registerMenuItems(pluginName: string, items: MenuItem[]): void {
    if (!pluginName) {
      throw new Error('Plugin name is required for menu registration')
    }
    this.menuItems.set(pluginName, items)
  }

  getMenuItemsByPlugin(pluginName: string): MenuItem[] {
    return this.menuItems.get(pluginName) || []
  }

  getAllMenuItems(): MenuItem[] {
    const allItems: MenuItem[] = []

    for (const items of this.menuItems.values()) {
      allItems.push(...items)
    }

    return this.sortMenuItems(allItems)
  }

  private sortMenuItems(items: MenuItem[]): MenuItem[] {
    return items.sort((a, b) => {
      const orderA = a.order ?? 999
      const orderB = b.order ?? 999

      if (orderA !== orderB) {
        return orderA - orderB
      }

      return a.title.localeCompare(b.title)
    })
  }

  removeMenuItems(pluginName: string): boolean {
    return this.menuItems.delete(pluginName)
  }

  clear(): void {
    this.menuItems.clear()
  }

  getPluginCount(): number {
    return this.menuItems.size
  }

  getTotalMenuItemsCount(): number {
    let count = 0
    for (const items of this.menuItems.values()) {
      count += items.length
    }
    return count
  }
}
