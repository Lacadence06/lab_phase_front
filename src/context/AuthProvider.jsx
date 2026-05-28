import { useState, useEffect, useCallback } from "react"
import { AuthContext } from "./AuthContext.js"
import { authService } from "../services/auth.service.js"

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("user")
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })
  const [token, setToken] = useState(() => localStorage.getItem("token"))
  const [loading, setLoading] = useState(!!localStorage.getItem("token"))

  // Vérifie au montage que le token stocké est encore valide
  useEffect(() => {
    let cancelled = false
    const verify = async () => {
      const currentToken = localStorage.getItem("token")
      if (!currentToken) {
        if (!cancelled) setLoading(false)
        return
      }
      try {
        const me = await authService.me()
        if (cancelled) return
        setUser(me)
        localStorage.setItem("user", JSON.stringify(me))
      } catch {
        // intercepteur axios gère déjà le logout sur 401
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    verify()
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async ({ identifier, password }) => {
    const data = await authService.login({ identifier, password })
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))
    return data
  }, [])

  const register = useCallback(async ({ username, email, password }) => {
    const data = await authService.register({ username, email, password })
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))
    return data
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  }, [])

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token,
    login,
    register,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
