# Playground Application

Test application demonstrating the Vue3 micro-frontend architecture with all packages integrated.

## Features

- **Frame Plugin**: Provides layout shell, theme management, and plugin registry
- **Content Template Plugin**: Example content package with demo views
- **API Client**: Multi-service routing with interceptors
- **Hot Module Replacement**: Fast development with Vite

## Quick Start

```bash
# Install dependencies (from root)
cd ../
pnpm install

# Run playground
pnpm dev
```

The application will be available at `http://localhost:3000`

## What's Demonstrated

### Plugin Registration Flow

1. **API Client Creation**: Multi-service configuration with auth interceptors
2. **Frame Plugin**: Layout, theme, and registry system installation
3. **Content Package**: Menu and route registration
4. **Route Aggregation**: All routes from content packages added to router

### Features to Test

- **Navigation**: Use the sidebar menu to navigate between views
- **Dark Mode**: Click the theme toggle in the app bar
- **Responsive Design**: Resize browser to see drawer behavior
- **Menu Aggregation**: Multiple content packages contribute to single menu

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_AUTH_API_URL=http://localhost:8001
VITE_PRODUCT_API_URL=http://localhost:8002
```

## Adding More Content Packages

To add additional content packages:

1. Create a new package in `packages/`
2. Implement the `createYourContentPlugin()` function
3. Add to playground in `src/main.ts`:

```typescript
import { createYourContentPlugin } from '@scope/your-content'

// After frame plugin
app.use(createYourContentPlugin())
```

## Development

### File Structure

```
playground/
├── src/
│   ├── config/
│   │   └── api-config.ts    # Multi-service API configuration
│   ├── App.vue              # Root component using AppLayout
│   └── main.ts              # Plugin registration flow
├── index.html
├── package.json
└── vite.config.ts
```

### Debug Console

Open browser console to see detailed plugin registration logs:
- API client creation
- Frame plugin installation
- Content package registration
- Route aggregation
- Menu item collection

## Building for Production

```bash
pnpm build:playground
```

Output will be in `dist/` directory.
