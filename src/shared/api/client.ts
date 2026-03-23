// ─── API Client (Axios) ───
// Configured Axios instance pointing at DummyJSON (https://dummyjson.com).
// All features import this instance for their API calls.
//
// To swap backends: change baseURL and adjust interceptors.
// Feature api/ layers won't change — they just call api.get/post/etc.

import axios from 'axios'

/**
 * Pre-configured Axios instance.
 *
 * @example
 * import { api } from '@startline/shared'
 * const { data } = await api.get('/users', { params: { limit: 10 } })
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://dummyjson.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ─── Response interceptor ───
// Normalize errors for consistent handling across features.

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Unknown error'
    const status = error.response?.status || 500
    return Promise.reject(new ApiError(status, message))
  }
)

/** Typed API error for consistent error handling */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}
