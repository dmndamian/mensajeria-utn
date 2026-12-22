import { createContext, useContext, useState } from 'react'
import { load, save } from '../utils/storage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => load('msg-user', null))

  const login = (name) => {
    const newUser = { name }
    save('msg-user', newUser)
    setUser(newUser)
  }

  const logout = () => {
    save('msg-user', null)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
