export interface MenuItem {
  title: string
  icon?: string
  to?: string
  children?: MenuItem[]
  order?: number
  group?: string
  requiresAuth?: boolean
  permissions?: string[]
  divider?: boolean
}

export interface MenuGroup {
  name: string
  title?: string
  order?: number
}
