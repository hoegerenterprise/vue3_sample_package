# @scope/frame

Frame package providing layout shell, plugin system, and theme management for the Vue3 micro-frontend architecture.

## Features

- **AppLayout Component**: Complete layout with app bar, navigation drawer, and content area
- **Plugin System**: Registry for content packages to register menus, routes, and components
- **Theme Management**: Dark/light mode with persistence
- **Menu Aggregation**: Collect and display menu items from all installed content packages
- **Route Aggregation**: Centralize routes from multiple packages
- **Vuetify Integration**: Pre-configured Vuetify with customizable themes

## Installation

```bash
pnpm add @scope/frame @scope/core
pnpm add vue vue-router vuetify @mdi/font
```

## Usage

### Basic Setup

```typescript
import { createApp } from 'vue'
import { createFramePlugin } from '@scope/frame'
import { createApiClient } from '@scope/core'

const app = createApp(App)

const apiClient = createApiClient({
  services: [
    { name: 'default', baseURL: 'https://api.example.com' }
  ]
})

app.use(createFramePlugin({
  apiClient,
  title: 'My Application'
}))

app.mount('#app')
```

### Using AppLayout

```vue
<template>
  <AppLayout title="My App">
    <template #app-bar-actions>
      <v-btn>Custom Action</v-btn>
    </template>
  </AppLayout>
</template>

<script setup lang="ts">
import { AppLayout } from '@scope/frame'
</script>
```

### Theme Management

```vue
<script setup lang="ts">
import { useAppTheme } from '@scope/frame'

const { isDark, toggleTheme, setTheme } = useAppTheme()
</script>
```

### Custom Theme Colors

```typescript
app.use(createFramePlugin({
  vuetifyOptions: {
    theme: {
      themes: {
        light: {
          colors: {
            primary: '#1976D2',
            secondary: '#424242'
          }
        }
      }
    }
  }
}))
```

## Components

- **AppLayout** - Main layout wrapper
- **AppBar** - Top app bar with theme toggle
- **NavigationDrawer** - Collapsible sidebar with aggregated menu items

## Composables

- **useAppTheme()** - Theme management
- **useNavigation()** - Access menu items and routes

## License

MIT
