import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { apiFetch } from '../api.js'

const AuthContext = createContext(null)

// La sessió viu només en memòria: en recarregar la pàgina es tanca.
// (Més endavant el refresh token anirà en una cookie httpOnly.)
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)

  const login = useCallback(async (email, password) => {
    const { data } = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
    setSession({
      user: data.user,
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    })
    return data.user
  }, [])

  // El registre no inicia sessió: només crea el compte (així ho fa el backend).
  const register = useCallback(
    (payload) => apiFetch('/api/auth/register', { method: 'POST', body: payload }),
    [],
  )

  const logout = useCallback(async () => {
    const current = session
    setSession(null)
    if (current && current.refreshToken) {
      try {
        await apiFetch('/api/auth/logout', {
          method: 'POST',
          body: { refreshToken: current.refreshToken },
        })
      } catch (err) {
        console.warn('No s’ha pogut revocar el refresh token', err)
      }
    }
  }, [session])

  const value = useMemo(
    () => ({
      user: session ? session.user : null,
      accessToken: session ? session.accessToken : null,
      login,
      register,
      logout,
    }),
    [session, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth ha d’usar-se dins d’un AuthProvider')
  return ctx
}
