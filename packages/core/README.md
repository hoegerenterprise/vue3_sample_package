# @scope/core

Core package providing API client, service registry, and shared utilities for the Vue3 micro-frontend architecture.

## Features

- **Multi-Service API Client**: Axios-based client with support for multiple microservices
- **Service Registry**: Route requests to different backend services (auth-service, user-service, etc.)
- **Request/Response Interceptors**: Built-in support for authentication, error handling, and logging
- **API Module Pattern**: Base classes for creating structured API modules
- **Vue Composables**: `useApi()` for easy API access in components
- **Storage Utilities**: Type-safe localStorage/sessionStorage helpers

## Installation

```bash
pnpm add @scope/core
```

## Usage

### Basic Setup

```typescript
import { createApiClient, API_CLIENT_KEY } from '@scope/core'

// Create API client with configuration
const apiClient = createApiClient({
  services: [
    { name: 'default', baseURL: 'https://api.example.com' },
    { name: 'auth-service', baseURL: 'https://auth.example.com' },
  ],
  interceptors: {
    request: [
      (config) => {
        const token = localStorage.getItem('access_token')
        if (token) config.headers.Authorization = `Bearer ${token}`
        return config
      }
    ]
  }
})

// Provide to Vue app
app.provide(API_CLIENT_KEY, apiClient)
```

### Using in Components

```vue
<script setup lang="ts">
import { useApi } from '@scope/core'

const { auth, user } = useApi()

async function login() {
  const response = await auth.login({ email, password })
  console.log('Logged in:', response.user)
}
</script>
```

### Creating Custom API Modules

```typescript
import { BaseApi } from '@scope/core'

export class ProductApi extends BaseApi {
  constructor(client: ApiClient) {
    super(client, 'product-service')
  }

  async getProducts(): Promise<Product[]> {
    return this.get('/products')
  }
}
```

## API

### `createApiClient(config)`

Creates a new API client instance.

**Parameters:**
- `config.services` - Array of service configurations
- `config.interceptors` - Request/response interceptors
- `config.timeout` - Default timeout in milliseconds

### `useApi()`

Vue composable that provides access to API client and modules.

**Returns:**
- `client` - Raw API client instance
- `auth` - Authentication API module
- `user` - User API module

### `BaseApi`

Base class for creating API modules with automatic service routing.

## License

MIT
