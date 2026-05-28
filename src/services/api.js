import axios from "axios"

// Backend de production déployé sur Render.
const RENDER_API = "https://todolist-backend-nxhe.onrender.com/api"

/**
 * Détermine l'URL de l'API à utiliser :
 * 1. VITE_API_URL (.env / variable Vercel) si défini → priorité absolue
 * 2. Sinon, si on tourne sur un vrai domaine (prod déployée, ex: *.vercel.app)
 *    et pas en local → on pointe sur Render (infaillible même sans .env).
 * 3. Sinon (dev local sur localhost) → /api relatif géré par le proxy Vite.
 */
const resolveApiUrl = () => {
  const envUrl = import.meta.env.VITE_API_URL
  if (envUrl && envUrl.trim()) return envUrl.trim()

  if (typeof window !== "undefined") {
    const host = window.location.hostname
    const isLocal =
      host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0"
    if (!isLocal) return RENDER_API // déployé (Vercel, etc.) → Render
  }

  return "/api" // dev local → proxy Vite vers http://localhost:5000
}

const API_URL = resolveApiUrl()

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
