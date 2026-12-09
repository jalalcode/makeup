import { useAuth } from '../store/auth'

const BASE = import.meta.env.VITE_API_URL || ''

export class ApiError extends Error {
  constructor(error, status, data) {
    super(error)
    this.key = error || 'errors.generic'
    this.status = status
    this.data = data
  }
}

/** One HTTP client for the whole app: adds the admin token and unwraps {success,data,error}. */
export async function api(path, { method = 'GET', body, raw = false, form } = {}) {
  const headers = {}
  const token = useAuth.getState().token
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  let res
  try {
    res = await fetch(BASE + path, { method, headers, body: form ?? (body !== undefined ? JSON.stringify(body) : undefined) })
  } catch {
    throw new ApiError('errors.network', 0)
  }
  if (res.status === 401 && token && path.startsWith('/api/admin')) useAuth.getState().logout()
  if (raw) {
    if (!res.ok) throw new ApiError('errors.generic', res.status)
    return res
  }
  const json = await res.json().catch(() => null)
  if (!json || !json.success) throw new ApiError(json?.error, res.status, json?.data)
  return json.data
}

export const assetUrl = (u) => (u && u.startsWith('/') ? BASE + u : u)
