import { Link } from "react-router-dom"
import {
  CheckCircle2,
  Circle,
  Eye,
  Lock,
  Globe,
  Pencil,
  Trash2,
  CalendarDays,
  AlertCircle,
  Inbox
} from "lucide-react"
import { formatDate, isOverdue, getCreatorName, getCreatorId } from "../../utils/format.js"
import { useAuth } from "../../hooks/useAuth.js"
import "./TaskTable.css"

const TaskTable = ({
  tasks,
  onToggleCompleted,
  onTogglePrivate,
  onDelete,
  loading
}) => {
  const { user } = useAuth()

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner spinner-dark spinner-lg" />
      </div>
    )
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <Inbox size={32} />
        </div>
        <h3>Aucune tâche</h3>
        <p>Commencez par créer votre première tâche.</p>
        <Link to="/tasks/new" className="btn btn-primary mt-4">
          Créer une tâche
        </Link>
      </div>
    )
  }

  return (
    <div className="task-table-wrapper">
      <table className="task-table">
        <thead>
          <tr>
            <th style={{ width: 44 }}></th>
            <th>Titre</th>
            <th>Statut</th>
            <th>Visibilité</th>
            <th>Date limite</th>
            <th>Créateur</th>
            <th style={{ width: 180, textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => {
            const isOwner = getCreatorId(task) === user?.id
            const overdue = isOverdue(task.dueDate, task.completed)
            return (
              <tr key={task._id} className={task.completed ? "row-completed" : ""}>
                <td>
                  <button
                    type="button"
                    className="check-btn"
                    onClick={() =>
                      isOwner && onToggleCompleted(task._id, !task.completed)
                    }
                    disabled={!isOwner}
                    title={
                      isOwner
                        ? task.completed
                          ? "Marquer comme à faire"
                          : "Marquer comme terminée"
                        : "Seul le créateur peut modifier cette tâche"
                    }
                  >
                    {task.completed ? (
                      <CheckCircle2 size={20} className="check-icon-done" />
                    ) : (
                      <Circle size={20} className="check-icon" />
                    )}
                  </button>
                </td>
                <td>
                  <Link to={`/tasks/${task._id}`} className="task-title-link">
                    {task.title}
                  </Link>
                  {task.description && (
                    <div className="task-desc-preview">
                      {task.description.length > 60
                        ? task.description.slice(0, 60) + "…"
                        : task.description}
                    </div>
                  )}
                </td>
                <td>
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
                </td>
                <td>
                  <button
                    type="button"
                    className={`badge ${
                      task.private ? "badge-private" : "badge-public"
                    } badge-clickable`}
                    onClick={() =>
                      isOwner && onTogglePrivate(task._id, !task.private)
                    }
                    disabled={!isOwner}
                    title={
                      isOwner
                        ? "Basculer la visibilité"
                        : "Seul le créateur peut modifier cette tâche"
                    }
                  >
                    {task.private ? (
                      <>
                        <Lock size={12} />
                        Privée
                      </>
                    ) : (
                      <>
                        <Globe size={12} />
                        Publique
                      </>
                    )}
                  </button>
                </td>
                <td>
                  {task.dueDate ? (
                    <span className={`due-date ${overdue ? "overdue" : ""}`}>
                      {overdue ? (
                        <AlertCircle size={14} />
                      ) : (
                        <CalendarDays size={14} />
                      )}
                      {formatDate(task.dueDate)}
                    </span>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
                <td>
                  <span className="creator-name">{getCreatorName(task)}</span>
                  {isOwner && <span className="badge badge-neutral creator-you">vous</span>}
                </td>
                <td>
                  <div className="task-actions">
                    <Link
                      to={`/tasks/${task._id}`}
                      className="btn btn-ghost btn-icon"
                      title="Détails"
                    >
                      <Eye size={16} />
                    </Link>
                    {isOwner && (
                      <>
                        <Link
                          to={`/tasks/${task._id}/edit`}
                          className="btn btn-ghost btn-icon"
                          title="Modifier"
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          type="button"
                          className="btn btn-ghost btn-icon btn-icon-danger"
                          onClick={() => onDelete(task)}
                          title="Supprimer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default TaskTable
