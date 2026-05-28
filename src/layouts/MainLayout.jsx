import { Outlet } from "react-router-dom"
import Navbar from "../components/common/Navbar.jsx"
import "./MainLayout.css"

const MainLayout = () => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">
        <div className="main-content-inner">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
