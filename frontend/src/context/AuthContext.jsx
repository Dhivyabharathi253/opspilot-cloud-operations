import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

function readStoredAuth() {
  const token = localStorage.getItem('authToken')
  const storedUser = localStorage.getItem('authUser')

  if (!storedUser) {
    return { token, user: null }
  }

  try {
    return { token, user: JSON.parse(storedUser) }
  } catch {
    localStorage.removeItem('authUser')
    return { token, user: null }
  }

}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readStoredAuth)

  const login = (nextAuth) => {
    localStorage.setItem('authToken', nextAuth.token)
    localStorage.setItem('authUser', JSON.stringify(nextAuth.user))
    setAuth(nextAuth)
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('authUser')
    setAuth({ token: null, user: null })
  }

  const value = useMemo(
    () => ({
      ...auth,
      isAuthenticated: Boolean(auth.token),
      login,
      logout,
    }),
    [auth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
