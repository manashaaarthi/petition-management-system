import { createContext, useContext, useState, useCallback } from 'react'
import * as auth from './authService.js'
const Ctx = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => auth.currentUser())
  const login = useCallback(async (role, e, p) => setUser(await auth.login(role, e, p)), [])
  const register = useCallback(async (d) => setUser(await auth.registerCitizen(d)), [])
  const logout = useCallback(() => { auth.logout(); setUser(null) }, [])
  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>
}
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(Ctx)
