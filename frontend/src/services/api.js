const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(errorText || 'Metro service unavailable.')
  }

  return response.json()
}

export const api = {
  health: () => request('/health'),
  getStations: () => request('/stations'),
  getNetwork: () => request('/network'),
  planRoute: (payload) => request('/routes', { method: 'POST', body: JSON.stringify(payload) }),
  calculateFare: (payload) => request('/fare', { method: 'POST', body: JSON.stringify(payload) }),
}
