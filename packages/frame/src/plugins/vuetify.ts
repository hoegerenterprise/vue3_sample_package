import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify, type ThemeDefinition } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const lightTheme: ThemeDefinition = {
  dark: false,
  colors: {
    primary: '#42b883',
    secondary: '#2c3e50',
    accent: '#35a372',
    error: '#dc3545',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
    background: '#FFFFFF',
    surface: '#FFFFFF',
  },
}

const darkTheme: ThemeDefinition = {
  dark: true,
  colors: {
    primary: '#42b883',
    secondary: '#1e1e1e',
    accent: '#35a372',
    error: '#ff5252',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
    background: '#121212',
    surface: '#1e1e1e',
  },
}

export interface VuetifyOptions {
  theme?: {
    defaultTheme?: string
    themes?: {
      light?: Partial<ThemeDefinition>
      dark?: Partial<ThemeDefinition>
    }
  }
}

export function createVuetifyInstance(options: VuetifyOptions = {}) {
  const savedTheme = typeof window !== 'undefined'
    ? localStorage.getItem('theme')
    : null

  return createVuetify({
    components,
    directives,
    theme: {
      defaultTheme: options.theme?.defaultTheme || savedTheme || 'light',
      themes: {
        light: {
          ...lightTheme,
          ...options.theme?.themes?.light,
          colors: {
            ...lightTheme.colors,
            ...options.theme?.themes?.light?.colors,
          }
        },
        dark: {
          ...darkTheme,
          ...options.theme?.themes?.dark,
          colors: {
            ...darkTheme.colors,
            ...options.theme?.themes?.dark?.colors,
          }
        },
      },
    },
    icons: {
      defaultSet: 'mdi',
    },
  })
}

export default createVuetifyInstance()
