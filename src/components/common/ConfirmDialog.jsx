import { AlertTriangle } from "lucide-react"
import Modal from "./Modal.jsx"

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title = "Confirmer l'action",
  message = "Êtes-vous sûr ?",
  confirmLabel = "Confirmer",
  cancelLabel = "Annuler",
  danger = false,
  loading = false
}) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={loading}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`btn ${danger ? "btn-danger" : "btn-primary"}`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? <span className="spinner" /> : confirmLabel}
          </button>
        </>
      }
    >
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        {danger && (
          <div
            style={{
              flexShrink: 0,
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "var(--color-danger-light)",
              color: "var(--color-danger)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <AlertTriangle size={20} />
          </div>
        )}
        <p style={{ color: "var(--color-text-secondary)", paddingTop: 6 }}>
          {message}
        </p>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
