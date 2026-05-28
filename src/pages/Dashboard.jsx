import { useState, useMemo } from "react"
import { Link } from "react-router-dom"
import { Plus, AlertCircle } from "lucide-react"
import { useTasks } from "../hooks/useTasks.js"
import { useAuth } from "../hooks/useAuth.js"
import { getCreatorId } from "../utils/format.js"
import StatsCards from "../components/dashboard/StatsCards.jsx"
import TaskFilters from "../components/tasks/TaskFilters.jsx"
import TaskTable from "../components/tasks/TaskTable.jsx"
import ConfirmDialog from "../components/common/ConfirmDialog.jsx"

const initialFilters = {
  searchTitle: "",
  searchDescription: "",
  status: "all", // all | pending | completed
  visibility: "all", // all | public | private
  sortByDueDate: "none" // none | asc | desc
}

const Dashboard = () => {
  const { user } = useAuth()
  const {
    tasks,
    loading,
    error,
    toggleCompleted,
    togglePrivate,
    removeTask
  } = useTasks()
  const [filters, setFilters] = useState(initialFilters)
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  // Statistiques calculées sur l'ensemble visible
  const stats = useMemo(() => {
    const myTasks = tasks.filter((t) => getCreatorId(t) === user?.id)
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.completed).length,
      pending: tasks.filter((t) => !t.completed).length,
      privateOwn: myTasks.filter((t) => t.private).length
    }
  }, [tasks, user])

  // Filtrage + tri
  const filteredTasks = useMemo(() => {
    let result = [...tasks]

    if (filters.searchTitle.trim()) {
      const q = filters.searchTitle.toLowerCase()
      result = result.filter((t) => t.title?.toLowerCase().includes(q))
    }
    if (filters.searchDescription.trim()) {
      const q = filters.searchDescription.toLowerCase()
      result = result.filter((t) => t.description?.toLowerCase().includes(q))
    }
    if (filters.status === "completed") {
      result = result.filter((t) => t.completed)
    } else if (filters.status === "pending") {
      result = result.filter((t) => !t.completed)
    }
    if (filters.visibility === "public") {
      result = result.filter((t) => !t.private)
    } else if (filters.visibility === "private") {
      result = result.filter((t) => t.private)
    }

    if (filters.sortByDueDate !== "none") {
      result.sort((a, b) => {
        // Tâches sans dueDate à la fin
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        const diff = new Date(a.dueDate) - new Date(b.dueDate)
        return filters.sortByDueDate === "asc" ? diff : -diff
      })
    }

    return result
  }, [tasks, filters])

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return
    setDeleting(true)
    try {
      await removeTask(taskToDelete._id)
      setTaskToDelete(null)
    } catch {
      // erreur silencieuse, ConfirmDialog reste ouverte
    } finally {
      setDeleting(false)
    }
  }

  const handleToggleCompleted = async (id, completed) => {
    try {
      await toggleCompleted(id, completed)
    } catch (err) {
      console.error(err)
    }
  }

  const handleTogglePrivate = async (id, isPrivate) => {
    try {
      await togglePrivate(id, isPrivate)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 24,
          gap: 16,
          flexWrap: "wrap"
        }}
      >
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>
            Bonjour, {user?.username} 
          </h1>
          <p className="text-secondary">
            Voici un aperçu de vos tâches et de celles partagées.
          </p>
        </div>
        <Link to="/tasks/new" className="btn btn-primary">
          <Plus size={16} />
          Nouvelle tâche
        </Link>
      </div>

      <StatsCards stats={stats} />

      {error && (
        <div className="alert alert-danger">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      <TaskFilters filters={filters} setFilters={setFilters} />

      <TaskTable
        tasks={filteredTasks}
        loading={loading}
        onToggleCompleted={handleToggleCompleted}
        onTogglePrivate={handleTogglePrivate}
        onDelete={(task) => setTaskToDelete(task)}
      />

      <ConfirmDialog
        open={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Supprimer la tâche"
        message={`Voulez-vous vraiment supprimer « ${taskToDelete?.title} » ? Cette action est définitive.`}
        confirmLabel="Supprimer"
        danger
        loading={deleting}
      />
    </div>
  )
}

export default Dashboard
