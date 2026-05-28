import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { CheckSquare, UserPlus, User, Mail, Lock } from "lucide-react"
import { useAuth } from "../../hooks/useAuth.js"
import "./AuthPages.css"

const Register = () => {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!form.username.trim() || !form.email.trim() || !form.password) {
      setError("Tous les champs sont obligatoires")
      return
    }
    if (form.username.trim().length < 3) {
      setError("Le nom d'utilisateur doit faire au moins 3 caractères")
      return
    }
    if (form.password.length < 6) {
      setError("Le mot de passe doit faire au moins 6 caractères")
      return
    }
    if (form.password !== form.confirmPassword) {
      setError("Les mots de passe ne correspondent pas")
      return
    }

    setLoading(true)
    try {
      await register({
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password
      })
      navigate("/dashboard", { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.errors?.[0]?.msg ||
          "Erreur lors de la création du compte"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <CheckSquare size={28} />
          <h1>TaskFlow</h1>
        </div>
        <h2 className="auth-title">Créez votre compte</h2>
        <p className="auth-subtitle">
          Commencez à organiser vos tâches en quelques secondes.
        </p>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Nom d'utilisateur
            </label>
            <div className="input-with-icon">
              <User size={16} className="icon-left" />
              <input
                id="username"
                type="text"
                className="form-input"
                value={form.username}
                onChange={handleChange("username")}
                placeholder="johndoe"
                autoComplete="username"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <div className="input-with-icon">
              <Mail size={16} className="icon-left" />
              <input
                id="email"
                type="email"
                className="form-input"
                value={form.email}
                onChange={handleChange("email")}
                placeholder="exemple@mail.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Mot de passe
            </label>
            <div className="input-with-icon">
              <Lock size={16} className="icon-left" />
              <input
                id="password"
                type="password"
                className="form-input"
                value={form.password}
                onChange={handleChange("password")}
                placeholder="6 caractères minimum"
                autoComplete="new-password"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">
              Confirmer le mot de passe
            </label>
            <div className="input-with-icon">
              <Lock size={16} className="icon-left" />
              <input
                id="confirmPassword"
                type="password"
                className="form-input"
                value={form.confirmPassword}
                onChange={handleChange("confirmPassword")}
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Création…
              </>
            ) : (
              <>
                <UserPlus size={16} />
                Créer mon compte
              </>
            )}
          </button>
        </form>

        <p className="auth-footer">
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
