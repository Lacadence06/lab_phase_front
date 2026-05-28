import { Link } from "react-router-dom"
import { Home, FileQuestion } from "lucide-react"

const NotFound = () => {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 20
      }}
    >
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: "50%",
          background: "var(--color-primary-light)",
          color: "var(--color-primary-dark)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18
        }}
      >
        <FileQuestion size={36} />
      </div>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>
        Page introuvable
      </h1>
      <p className="text-secondary mb-4" style={{ maxWidth: 400 }}>
        La page que vous cherchez n'existe pas ou a été déplacée.
      </p>
      <Link to="/dashboard" className="btn btn-primary mt-4">
        <Home size={16} />
        Retour au dashboard
      </Link>
    </div>
  )
}

export default NotFound
