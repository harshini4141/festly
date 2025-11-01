const BASE = import.meta.env.VITE_API_BASE_URL || '/api'

function getAuthHeader() {
  try {
    const token = localStorage.getItem('festly_token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  } catch {
    return {}
  }
}

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeader(), ...(options.headers || {}) },
    credentials: 'include',
    ...options,
  })
  if (!res.ok) {
    let msg = 'Request failed'
    try { const j = await res.json(); msg = j.message || msg } catch { /* ignore parse error */ }
    throw new Error(msg)
  }
  if (res.status === 204) return null
  return res.json()
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
}
