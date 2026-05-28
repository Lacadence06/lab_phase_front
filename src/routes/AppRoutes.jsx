import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "../components/common/ProtectedRoute.jsx"
import PublicRoute from "../components/common/PublicRoute.jsx"
import MainLayout from "../layouts/MainLayout.jsx"

import Login from "../pages/auth/Login.jsx"
import Register from "../pages/auth/Register.jsx"
import Dashboard from "../pages/Dashboard.jsx"
import TaskDetails from "../pages/TaskDetails.jsx"
import TaskCreate from "../pages/TaskCreate.jsx"
import TaskEdit from "../pages/TaskEdit.jsx"
import NotFound from "../pages/NotFound.jsx"

const AppRoutes = () => {
  return (
    <Routes>
      {/* Routes publiques (redirigent vers /dashboard si déjà connecté) */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />

      {/* Routes protégées avec layout principal */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks/new" element={<TaskCreate />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
        <Route path="/tasks/:id/edit" element={<TaskEdit />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes
