import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('user', null)

  const login = async (email, password) => {
    const res = await fetch('https://final-project-1-v1la.onrender.com/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.message || 'ავტორიზაცია ვერ მოხერხდა')
    }

    setUser({ email: data.email, token: data.token })
    return data
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}




export function useAuth() {
  return useContext(AuthContext)
}
