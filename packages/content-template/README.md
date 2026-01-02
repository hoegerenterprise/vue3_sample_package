# @scope/content-template

Example content package demonstrating how to create pluggable modules that register with the frame.

## Features

- Menu item registration
- Route registration
- Example views (Home, Dashboard, About, Settings)
- Plugin-based architecture

## Installation

```bash
pnpm add @scope/content-template @scope/frame @scope/core
```

## Usage

```typescript
import { createApp } from 'vue'
import { createFramePlugin } from '@scope/frame'
import { createContentTemplatePlugin } from '@scope/content-template'

const app = createApp(App)

// Install frame first
app.use(createFramePlugin())

// Then install content packages
app.use(createContentTemplatePlugin())

app.mount('#app')
```

## Creating Your Own Content Package

Use this package as a template for creating your own content packages:

1. **Create config files:**
   - `config/menu-items.ts` - Define navigation menu items
   - `config/routes.ts` - Define Vue Router routes

2. **Create views:**
   - Add your Vue components in `views/`

3. **Create plugin:**
   - Export a plugin that registers with the frame

### Example Plugin

```typescript
import type { ContentPlugin } from '@scope/frame'
import { menuItems } from './config/menu-items'
import { routes } from './config/routes'

export function createMyContentPlugin(): ContentPlugin {
  return {
    name: '@scope/my-content',
    version: '1.0.0',
    menuItems,
    routes,
    install(app, context) {
      // Optional: Additional setup
    }
  }
}
```

## What's Included

- **4 Demo Views:**
  - HomeView - Landing page
  - DashboardView - Stats and activity dashboard
  - AboutView - About/features page
  - SettingsView - Settings with theme toggle

- **Menu Configuration:**
  - Automatically registers with frame's navigation
  - Ordered menu items with icons

- **Routes:**
  - Lazy-loaded route components
  - Meta information for each route

## License

MIT
