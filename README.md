# Vue3 Micro-Frontend Architecture

A scalable micro-frontend system with pluggable content packages and centralized API management.

## Architecture

### Packages

- **@scope/core** - Foundation package with API client, service registry, and shared utilities
- **@scope/frame** - Layout shell with AppBar, NavigationDrawer, theme management, and plugin system
- **@scope/content-template** - Example content package demonstrating menu/route registration

### Playground

Test application demonstrating full integration of all packages.

## Quick Start

```bash
# Install dependencies
pnpm install

# Run playground in development mode
pnpm dev

# Build all packages
pnpm build

# Build specific package
pnpm build:core
pnpm build:frame
pnpm build:content
```

## Development

### Package Structure

```
vue3_sample_package/
├── packages/
│   ├── core/               # API client and utilities
│   ├── frame/              # Layout components and plugin system
│   └── content-template/   # Example content package
├── playground/             # Test application
├── package.json            # Root workspace config
├── pnpm-workspace.yaml     # Workspace definition
└── tsconfig.json           # Base TypeScript config
```

### Build Order

Due to package dependencies, build in this order:

1. **@scope/core** (no dependencies)
2. **@scope/frame** (depends on core)
3. **@scope/content-template** (depends on core + frame)

## Features

- Micro-frontend architecture with pluggable content packages
- Centralized API management with multi-service routing
- Vue plugin-based registration system
- Menu and route aggregation from multiple packages
- Theme management with dark mode support
- Full TypeScript support
- Monorepo with pnpm workspaces

## Creating New Content Packages

Content packages register with the frame using the Vue plugin API:

```typescript
export function createMyContentPlugin() {
  return {
    install(app: App) {
      const frame = app.config.globalProperties.$frame

      frame.registerContentPlugin({
        name: '@scope/my-content',
        menuItems: [...],        // Navigation menu items
        routes: [...],           // Vue Router routes
        components: {...},       // Shared components
        apiExtensions: {...}     // API module extensions
      })
    }
  }
}
```

See `packages/content-template` for a complete example.
