import api from "./api"

export const authService = {
  register: async ({ username, email, password }) => {
    const { data } = await api.post("/register", { username, email, password })
    return data
  },

  login: async ({ identifier, password }) => {
    // identifier peut être un email ou un username
    const isEmail = identifier.includes("@")
    const payload = isEmail
      ? { email: identifier, password }
      : { username: identifier, password }
    const { data } = await api.post("/login", payload)
    return data
  },

  me: async () => {
    const { data } = await api.get("/me")
    return data
  }
}
