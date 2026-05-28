import { useNavigate, Link } from "react-router-dom"
import { ArrowLeft, PlusSquare } from "lucide-react"
import TaskForm from "../components/tasks/TaskForm.jsx"
import { taskService } from "../services/task.service.js"

const TaskCreate = () => {
  const navigate = useNavigate()

  const handleSubmit = async (values) => {
    const created = await taskService.create(values)
    navigate(`/tasks/${created._id}`, { replace: true })
  }

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      <Link to="/dashboard" className="btn btn-ghost btn-sm mb-4">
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
            <PlusSquare size={20} />
          </div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700 }}>Nouvelle tâche</h1>
            <p className="text-sm text-secondary">
              Remplissez les informations ci-dessous.
            </p>
          </div>
        </div>

        <TaskForm
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
          submitLabel="Créer la tâche"
        />
      </div>
    </div>
  )
}

export default TaskCreate
