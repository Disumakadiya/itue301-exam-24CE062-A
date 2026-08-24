import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

function useAuth() {
  return useContext(AuthContext)
}

function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null)
  const [token, setToken] = useState(null)

  return (
    <AuthContext value={{ customer, token }}>
      {children}
    </AuthContext>
  )
}

export { AuthProvider, useAuth }