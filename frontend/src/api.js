const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD
    ? 'https://dentalbackend-8rbt.onrender.com/api'
    : 'http://localhost:8000/api')

function formatErrors(data) {
  if (!data || typeof data !== 'object') return null
  const parts = []
  for (const [field, value] of Object.entries(data)) {
    const messages = Array.isArray(value) ? value.join(' ') : String(value)
    parts.push(field === 'non_field_errors' || field === 'detail' ? messages : `${field}: ${messages}`)
  }
  return parts.join(' ') || null
}

async function request(path, options = {}) {
  let res
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    })
  } catch {
    throw new Error('Could not reach the server. Please check your connection and try again.')
  }

  let data = null
  try {
    data = await res.json()
  } catch {
    // no JSON body
  }

  if (!res.ok) {
    throw new Error(formatErrors(data) || 'Something went wrong. Please try again.')
  }
  return data
}

export const api = {
  getServices: () => request('/services/'),
  getContactInfo: () => request('/contact-info/'),
  createAppointment: (payload) =>
    request('/appointments/', { method: 'POST', body: JSON.stringify(payload) }),
  createContactMessage: (payload) =>
    request('/contact/', { method: 'POST', body: JSON.stringify(payload) }),
}
