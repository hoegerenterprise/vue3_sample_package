export class Storage {
  private storage: globalThis.Storage

  constructor(type: 'local' | 'session' = 'local') {
    if (typeof window === 'undefined') {
      throw new Error('Storage is only available in browser environment')
    }
    this.storage = type === 'local' ? window.localStorage : window.sessionStorage
  }

  get<T>(key: string): T | null {
    try {
      const item = this.storage.getItem(key)
      if (item === null) return null
      return JSON.parse(item) as T
    } catch (error) {
      console.error(`Error getting item "${key}" from storage:`, error)
      return null
    }
  }

  set<T>(key: string, value: T): void {
    try {
      const serialized = JSON.stringify(value)
      this.storage.setItem(key, serialized)
    } catch (error) {
      console.error(`Error setting item "${key}" in storage:`, error)
    }
  }

  remove(key: string): void {
    this.storage.removeItem(key)
  }

  clear(): void {
    this.storage.clear()
  }

  has(key: string): boolean {
    return this.storage.getItem(key) !== null
  }

  keys(): string[] {
    return Object.keys(this.storage)
  }
}

export const localStorage = new Storage('local')
export const sessionStorage = new Storage('session')

export function getStorageItem<T>(key: string, type: 'local' | 'session' = 'local'): T | null {
  const storage = type === 'local' ? localStorage : sessionStorage
  return storage.get<T>(key)
}

export function setStorageItem<T>(
  key: string,
  value: T,
  type: 'local' | 'session' = 'local'
): void {
  const storage = type === 'local' ? localStorage : sessionStorage
  storage.set(key, value)
}

export function removeStorageItem(key: string, type: 'local' | 'session' = 'local'): void {
  const storage = type === 'local' ? localStorage : sessionStorage
  storage.remove(key)
}
