// Client mínim per parlar amb l'API. Les rutes són relatives (/api/...):
// en desenvolupament el proxy de Vite les envia al backend.

export class ApiError extends Error {
  constructor(status, code, message, details = []) {
    super(message)
    this.status = status
    this.code = code
    this.details = details
  }
}

export async function apiFetch(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(path, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(0, 'NETWORK_ERROR', 'No s’ha pogut connectar amb el servidor.')
  }

  if (res.status === 204) return { success: true, data: null }

  const json = await res.json().catch(() => null)
  if (!res.ok) {
    const e = json && json.error
    if (!e) throw new ApiError(res.status, 'NETWORK_ERROR', 'El servidor no respon correctament.')
    throw new ApiError(res.status, e.code, e.message, e.details || [])
  }
  return json
}

// Missatge general per mostrar damunt del formulari, segons el codi d'error de l'API.
export function errorMessage(err) {
  switch (err.code) {
    case 'INVALID_CREDENTIALS':
      return 'Correu o contrasenya incorrectes.'
    case 'DUPLICATE_KEY':
      return 'Ja existeix un compte amb aquest correu.'
    case 'VALIDATION_ERROR':
      return 'Revisa les dades del formulari.'
    case 'NETWORK_ERROR':
      return 'No s’ha pogut connectar amb el servidor. Comprova que l’API està en marxa.'
    default:
      return 'S’ha produït un error inesperat. Torna-ho a provar.'
  }
}

// Errors per camp: { email: '...', password: '...' }
export function fieldErrors(err) {
  const out = {}
  if (err.code === 'DUPLICATE_KEY') out.email = 'Aquest correu ja està registrat.'
  for (const d of err.details || []) {
    if (d.field && !out[d.field]) out[d.field] = d.message
  }
  return out
}
