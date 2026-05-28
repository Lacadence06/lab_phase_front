import { useEffect, useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  Lock,
  Globe,
  Pencil,
  Trash2,
  User as UserIcon,
  AlertCircle,
  Clock
} from "lucide-react"
import { taskService } from "../services/task.service.js"
import { useAuth } from "../hooks/useAuth.js"
import { formatDate, formatDateTime, getCreatorName, getCreatorId, isOverdue } from "../utils/format.js"
import ConfirmDialog from "../components/common/ConfirmDialog.jsx"
import "./TaskDetails.css"

const TaskDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [errorStatus, setErrorStatus] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    const fetch = async () => {
      setLoading(true)
      setError("")
      setErrorStatus(null)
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

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner spinner-dark spinner-lg" />
      </div>
    )
  }

  // Cas tâche privée d'un autre user (403)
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
          <Lock size={28} />
        </div>
        <h2 style={{ marginBottom: 8 }}>Accès restreint</h2>
        <p className="text-secondary mb-4">
          Cette tâche est privée : seul son créateur peut la consulter.
        </p>
        <Link to="/dashboard" className="btn btn-primary mt-4">
          <ArrowLeft size={16} />
          Retour au dashboard
        </Link>
      </div>
    )
  }

  if (error || !task) {
    return (
      <div className="card" style={{ textAlign: "center", padding: 48 }}>
        <AlertCircle
          size={32}
          style={{ color: "var(--color-danger)", marginBottom: 8 }}
        />
        <h2 style={{ marginBottom: 8 }}>Tâche introuvable</h2>
        <p className="text-secondary mb-4">{error || "Cette tâche n'existe pas ou n'est pas accessible."}</p>
        <Link to="/dashboard" className="btn btn-primary">
          <ArrowLeft size={16} />
          Retour au dashboard
        </Link>
      </div>
    )
  }

  const isOwner = getCreatorId(task) === user?.id
  const overdue = isOverdue(task.dueDate, task.completed)

  const handleToggleCompleted = async () => {
    if (!isOwner) return
    setActionLoading(true)
    try {
      const updated = await taskService.toggleCompleted(task._id, !task.completed)
      setTask(updated)
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la mise à jour")
    } finally {
      setActionLoading(false)
    }
  }

  const handleTogglePrivate = async () => {
    if (!isOwner) return
    setActionLoading(true)
    try {
      const updated = await taskService.togglePrivate(task._id, !task.private)
      setTask(updated)
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la mise à jour")
    } finally {
      setActionLoading(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await taskService.remove(task._id)
      navigate("/dashboard", { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la suppression")
      setDeleting(false)
      setConfirmOpen(false)
    }
  }

  return (
    <div className="task-details">
      <div className="task-details-header">
        <Link to="/dashboard" className="btn btn-ghost btn-sm">
          <ArrowLeft size={16} />
          Retour
        </Link>

        {isOwner && (
          <div className="task-details-actions">
            <Link to={`/tasks/${task._id}/edit`} className="btn btn-secondary">
              <Pencil size={16} />
              Modifier
            </Link>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => setConfirmOpen(true)}
            >
              <Trash2 size={16} />
              Supprimer
            </button>
          </div>
        )}
      </div>

      <div className="task-details-card">
        <div className="task-details-top">
          <div className="task-details-title-wrap">
            <h1 className={task.completed ? "completed-title" : ""}>
              {task.title}
            </h1>
            <div className="task-details-badges">
              {task.completed ? (
                <span className="badge badge-success">
                  <CheckCircle2 size={12} />
                  Terminé
                </span>
              ) : (
                <span className="badge badge-warning">
                  <Circle size={12} />
                  En cours
                </span>
              )}

              {task.private ? (
                <span className="badge badge-private">
                  <Lock size={12} />
                  Privée
                </span>
              ) : (
                <span className="badge badge-public">
                  <Globe size={12} />
                  Publique
                </span>
              )}
            </div>
          </div>

          {isOwner && (
            <div className="task-details-toggles">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleToggleCompleted}
                disabled={actionLoading}
              >
                {task.completed ? (
                  <>
                    <Circle size={16} />
                    Marquer à faire
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} />
                    Marquer terminée
                  </>
                )}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleTogglePrivate}
                disabled={actionLoading}
              >
                {task.private ? (
                  <>
                    <Globe size={16} />
                    Rendre publique
                  </>
                ) : (
                  <>
                    <Lock size={16} />
                    Rendre privée
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="task-details-meta">
          <div className="meta-item">
            <UserIcon size={16} />
            <div>
              <div className="meta-label">Créateur</div>
              <div className="meta-value">
                {getCreatorName(task)}
                {isOwner && (
                  <span className="badge badge-neutral creator-you">vous</span>
                )}
              </div>
            </div>
          </div>

          <div className="meta-item">
            <CalendarDays
              size={16}
              style={{ color: overdue ? "var(--color-danger)" : undefined }}
            />
            <div>
              <div className="meta-label">Date limite</div>
              <div
                className="meta-value"
                style={{ color: overdue ? "var(--color-danger)" : undefined }}
              >
                {task.dueDate ? formatDate(task.dueDate) : "—"}
                {overdue && (
                  <span className="text-xs" style={{ marginLeft: 8 }}>
                    (dépassée)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="meta-item">
            <Clock size={16} />
            <div>
              <div className="meta-label">Créée le</div>
              <div className="meta-value">{formatDateTime(task.createdAt)}</div>
            </div>
          </div>

          {task.updatedAt && task.updatedAt !== task.createdAt && (
            <div className="meta-item">
              <Clock size={16} />
              <div>
                <div className="meta-label">Modifiée le</div>
                <div className="meta-value">{formatDateTime(task.updatedAt)}</div>
              </div>
            </div>
          )}
        </div>

        <div className="task-details-section">
          <h3>Description</h3>
          {task.description ? (
            <p className="task-description">{task.description}</p>
          ) : (
            <p className="text-muted">Aucune description fournie.</p>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Supprimer la tâche"
        message={`Voulez-vous vraiment supprimer « ${task.title} » ?`}
        confirmLabel="Supprimer"
        danger
        loading={deleting}
      />
    </div>
  )
}

export default TaskDetails
