import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth.js"

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner spinner-dark spinner-lg" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute
