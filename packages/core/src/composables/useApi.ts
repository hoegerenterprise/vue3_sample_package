import { inject } from 'vue'
import type { ApiClient } from '../api/client/axios-instance'
import { AuthApi } from '../api/modules/auth-api'
import { UserApi } from '../api/modules/user-api'

export const API_CLIENT_KEY = Symbol('api-client')

export function useApi() {
  const client = inject<ApiClient>(API_CLIENT_KEY)

  if (!client) {
    throw new Error(
      'API client not provided. Make sure to install the core or frame plugin that provides the API client.'
    )
  }

  return {
    client,
    auth: new AuthApi(client),
    user: new UserApi(client),
  }
}
