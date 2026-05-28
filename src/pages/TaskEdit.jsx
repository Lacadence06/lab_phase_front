import { useEffect, useState } from "react"
import { useNavigate, useParams, Link } from "react-router-dom"
import { ArrowLeft, Pencil, AlertCircle, ShieldAlert } from "lucide-react"
import TaskForm from "../components/tasks/TaskForm.jsx"
import { taskService } from "../services/task.service.js"
import { useAuth } from "../hooks/useAuth.js"
import { getCreatorId } from "../utils/format.js"

const TaskEdit = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [errorStatus, setErrorStatus] = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetch = async () => {
      try {
        const data = await taskService.getOne(id)
        if (!cancelled) setTask(data)
      } catch (err) {
        if (!cancelled) {
          setErrorStatus(err.response?.status || null)
          setError(
            err.response?.data?.message || "Impossible de charger la tâche"
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetch()
    return () => {
      cancelled = true
    }
  }, [id])

  const handleSubmit = async (values) => {
    await taskService.update(id, values)
    navigate(`/tasks/${id}`, { replace: true })
  }

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner spinner-dark spinner-lg" />
      </div>
    )
  }

  // === Cas 1 : tâche privée d'un autre user (le backend renvoie 403 dès le fetch) ===
  if (errorStatus === 403) {
    return (
      <div className="card" style={{ textAlign: "center", padding: 48, maxWidth: 560, margin: "0 auto" }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "var(--color-warning-light)",
            color: "var(--color-warning)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 16
          }}
        >
          <ShieldAlert size={28} />
        </div>
        <h2 style={{ marginBottom: 8 }}>Modification non autorisée</h2>
        <p className="text-secondary mb-4">
          Seul le créateur d'une tâche peut la modifier ou la supprimer,
          qu'elle soit publique ou privée.
        </p>
        <Link to="/dashboard" className="btn btn-primary mt-4">
          <ArrowLeft size={16} />
          Retour au dashboard
        </Link>
      </div>
    )
  }

  // === Cas 2 : tâche introuvable / erreur réseau ===
  if (error || !task) {
    return (
      <div className="card" style={{ textAlign: "center", padding: 48, maxWidth: 560, margin: "0 auto" }}>
        <AlertCircle
          size={32}
          style={{ color: "var(--color-danger)", marginBottom: 8 }}
        />
        <h2 style={{ marginBottom: 8 }}>Impossible de modifier</h2>
        <p className="text-secondary mb-4">{error}</p>
        <Link to="/dashboard" className="btn btn-primary">
          <ArrowLeft size={16} />
          Retour au dashboard
        </Link>
      </div>
    )
  }

  // === Cas 3 : tâche publique d'un autre user (lecture OK, écriture interdite) ===
  if (getCreatorId(task) !== user?.id) {
    return (
      <div className="card" style={{ textAlign: "center", padding: 48, maxWidth: 560, margin: "0 auto" }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "var(--color-warning-light)",
            color: "var(--color-warning)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 16
          }}
        >
          <ShieldAlert size={28} />
        </div>
        <h2 style={{ marginBottom: 8 }}>Modification non autorisée</h2>
        <p className="text-secondary mb-4">
          Seul le créateur d'une tâche peut la modifier ou la supprimer,
          qu'elle soit publique ou privée.
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <Link to={`/tasks/${id}`} className="btn btn-secondary">
            Voir les détails
          </Link>
          <Link to="/dashboard" className="btn btn-primary">
            <ArrowLeft size={16} />
            Retour
          </Link>
        </div>
      </div>
    )
  }

  // === Cas nominal : créateur en train de modifier sa tâche ===
  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <Link to={`/tasks/${id}`} className="btn btn-ghost btn-sm mb-4">
        <ArrowLeft size={16} />
        Retour
      </Link>

      <div className="card">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 22,
            paddingBottom: 16,
            borderBottom: "1px solid var(--color-border)"
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              background: "var(--color-primary-light)",
              color: "var(--color-primary-dark)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <Pencil size={20} />
          </div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>Modifier la tâche</h1>
            <p className="text-sm text-secondary">
              Modifiez les informations puis enregistrez.
            </p>
          </div>
        </div>

        <TaskForm
          initialValues={task}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/tasks/${id}`)}
          submitLabel="Enregistrer les modifications"
        />
      </div>
    </div>
  )
}

export default TaskEdit
