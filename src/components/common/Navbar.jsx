import { Link, NavLink, useNavigate } from "react-router-dom"
import { CheckSquare, LayoutDashboard, Plus, LogOut, User } from "lucide-react"
import { useAuth } from "../../hooks/useAuth.js"
import "./Navbar.css"

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login", { replace: true })
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <CheckSquare size={22} />
          <span>TaskFlow</span>
        </Link>

        <nav className="navbar-links">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              "navbar-link" + (isActive ? " active" : "")
            }
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/tasks/new"
            className={({ isActive }) =>
              "navbar-link" + (isActive ? " active" : "")
            }
          >
            <Plus size={18} />
            <span>Nouvelle tâche</span>
          </NavLink>
        </nav>

        <div className="navbar-user">
          <div className="navbar-user-info">
            <div className="navbar-avatar">
              <User size={16} />
            </div>
            <div className="navbar-user-text">
              <span className="navbar-username">{user?.username}</span>
              <span className="navbar-email">{user?.email}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-ghost btn-sm navbar-logout"
            title="Se déconnecter"
          >
            <LogOut size={16} />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
