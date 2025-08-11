const API = import.meta.env.VITE_API_BASE || '/api'

export async function api(path: string, init: RequestInit = {}) {
  const res = await fetch(API + path, { credentials: 'include', ...init })
  return res
}

export const jsonHeaders = { 'Content-Type': 'application/json' }
