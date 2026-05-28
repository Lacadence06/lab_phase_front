import api from "./api"

export const taskService = {
  list: async () => {
    const { data } = await api.get("/tasks")
    return data
  },

  getOne: async (id) => {
    const { data } = await api.get(`/tasks/${id}`)
    return data
  },

  create: async (payload) => {
    const { data } = await api.post("/tasks", payload)
    return data
  },

  update: async (id, payload) => {
    const { data } = await api.put(`/tasks/${id}`, payload)
    return data
  },

  remove: async (id) => {
    const { data } = await api.delete(`/tasks/${id}`)
    return data
  },

  toggleCompleted: async (id, completed) => {
    const { data } = await api.patch(`/tasks/${id}/completed`, { completed })
    return data
  },

  togglePrivate: async (id, isPrivate) => {
    const { data } = await api.patch(`/tasks/${id}/private`, { private: isPrivate })
    return data
  }
}
