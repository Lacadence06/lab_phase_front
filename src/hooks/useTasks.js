import { useState, useEffect, useCallback } from "react"
import { taskService } from "../services/task.service.js"

export const useTasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await taskService.list()
      setTasks(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de charger les tâches")
      setTasks([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Chargement initial au montage
  useEffect(() => {
    let cancelled = false
    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await taskService.list()
        if (!cancelled) setTasks(Array.isArray(data) ? data : [])
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message || "Impossible de charger les tâches"
          )
          setTasks([])
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const createTask = async (payload) => {
    const created = await taskService.create(payload)
    setTasks((prev) => [created, ...prev])
    return created
  }

  const updateTask = async (id, payload) => {
    const updated = await taskService.update(id, payload)
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)))
    return updated
  }

  const removeTask = async (id) => {
    await taskService.remove(id)
    setTasks((prev) => prev.filter((t) => t._id !== id))
  }

  const toggleCompleted = async (id, completed) => {
    const updated = await taskService.toggleCompleted(id, completed)
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)))
    return updated
  }

  const togglePrivate = async (id, isPrivate) => {
    const updated = await taskService.togglePrivate(id, isPrivate)
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)))
    return updated
  }

  return {
    tasks,
    loading,
    error,
    refetch: fetchTasks,
    createTask,
    updateTask,
    removeTask,
    toggleCompleted,
    togglePrivate
  }
}
