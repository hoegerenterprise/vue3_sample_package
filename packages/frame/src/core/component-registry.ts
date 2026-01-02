import type { App, Component } from 'vue'

export class ComponentRegistry {
  private components: Map<string, Component> = new Map()

  registerComponent(name: string, component: Component): void {
    if (!name) {
      throw new Error('Component name is required')
    }
    if (!component) {
      throw new Error('Component is required')
    }
    this.components.set(name, component)
  }

  getComponent(name: string): Component | undefined {
    return this.components.get(name)
  }

  getAllComponents(): Map<string, Component> {
    return new Map(this.components)
  }

  hasComponent(name: string): boolean {
    return this.components.has(name)
  }

  removeComponent(name: string): boolean {
    return this.components.delete(name)
  }

  clear(): void {
    this.components.clear()
  }

  getCount(): number {
    return this.components.size
  }

  registerGlobally(app: App): void {
    for (const [name, component] of this.components.entries()) {
      app.component(name, component)
    }
  }
}
