import axios from "axios"

// URL de l'API :
// - Si VITE_API_URL est défini (.env) → on l'utilise (ex: Render prod)
// - Sinon, /api en relatif → géré par le proxy Vite vers http://localhost:5000
const API_URL = import.meta.env.VITE_API_URL || "/api"

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
})

// Intercepteur : ajoute automatiquement le token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Intercepteur de réponse : gère le 401 globalement
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const wasLoggedIn = !!localStorage.getItem("token")
      if (wasLoggedIn) {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        if (!window.location.pathname.includes("/login")) {
          window.location.href = "/login"
        }
      }
    }
    return Promise.reject(error)
  }
)

export default api
