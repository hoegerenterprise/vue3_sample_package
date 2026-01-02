import type { MenuItem } from '@scope/frame'

export const menuItems: MenuItem[] = [
  {
    title: 'Home',
    icon: 'mdi-home',
    to: '/',
    order: 0
  },
  {
    title: 'Dashboard',
    icon: 'mdi-view-dashboard',
    to: '/dashboard',
    order: 10
  },
  {
    title: 'About',
    icon: 'mdi-information',
    to: '/about',
    order: 20
  },
  {
    title: 'Settings',
    icon: 'mdi-cog',
    to: '/settings',
    order: 30
  }
]
