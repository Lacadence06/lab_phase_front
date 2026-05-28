import { useState } from "react"
import { Save, X, Lock, Globe } from "lucide-react"
import { toDateInputValue } from "../../utils/format.js"

const TaskForm = ({ initialValues = {}, onSubmit, onCancel, submitLabel = "Enregistrer" }) => {
  const [form, setForm] = useState({
    title: initialValues.title || "",
    description: initialValues.description || "",
    dueDate: toDateInputValue(initialValues.dueDate),
    private: !!initialValues.private
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [globalError, setGlobalError] = useState("")

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = "Le titre est obligatoire"
    if (form.title.trim().length > 200) errs.title = "Titre trop long (max 200)"
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setGlobalError("")
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }

    setSubmitting(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate || null,
        private: form.private
      })
    } catch (err) {
      const msg =
        err.response?.data?.errors?.[0]?.msg ||
        err.response?.data?.message ||
        "Une erreur est survenue"
      setGlobalError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {globalError && <div className="alert alert-danger">{globalError}</div>}

      <div className="form-group">
        <label className="form-label" htmlFor="title">
          Titre <span style={{ color: "var(--color-danger)" }}>*</span>
        </label>
        <input
          id="title"
          type="text"
          className="form-input"
          value={form.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="Ex : Réviser le cours de mathématiques"
          autoFocus
        />
        {errors.title && <div className="form-error">{errors.title}</div>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          className="form-textarea"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Détails de la tâche, contexte, sous-étapes…"
          rows={4}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="dueDate">
          Date limite
        </label>
        <input
          id="dueDate"
          type="date"
          className="form-input"
          value={form.dueDate}
          onChange={(e) => handleChange("dueDate", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Visibilité</label>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            type="button"
            className={`btn ${!form.private ? "btn-primary" : "btn-secondary"}`}
            onClick={() => handleChange("private", false)}
          >
            <Globe size={16} />
            Publique
          </button>
          <button
            type="button"
            className={`btn ${form.private ? "btn-primary" : "btn-secondary"}`}
            onClick={() => handleChange("private", true)}
          >
            <Lock size={16} />
            Privée
          </button>
        </div>
        <p className="text-sm text-muted mt-2">
          {form.private
            ? "Seul vous pourrez voir cette tâche."
            : "Cette tâche sera visible par tous les utilisateurs connectés."}
        </p>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 24 }}>
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            <X size={16} />
            Annuler
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <span className="spinner" />
              Enregistrement…
            </>
          ) : (
            <>
              <Save size={16} />
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  )
}

export default TaskForm
