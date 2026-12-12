import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import * as auth from './authService.js'
const Ctx = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  useEffect(() => auth.observeUser(
    (nextUser) => { setUser(nextUser); setAuthError(''); setLoading(false) },
    (error) => { setUser(null); setAuthError(error.message); setLoading(false) },
  ), [])

  const login = useCallback(async (role, email, password) => {
    const nextUser = await auth.login(role, email, password)
    setUser(nextUser)
    setAuthError('')
    return nextUser
  }, [])
  const register = useCallback(async (details) => {
    const nextUser = await auth.registerCitizen(details)
    setUser(nextUser)
    setAuthError('')
    return nextUser
  }, [])
  const logout = useCallback(async () => {
    await auth.logout()
    setUser(null)
  }, [])

  return <Ctx.Provider value={{ user, loading, authError, login, register, logout }}>{children}</Ctx.Provider>
}
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(Ctx)
