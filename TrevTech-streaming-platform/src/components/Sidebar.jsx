import { NavLink } from "react-router-dom"
import logo from "../assets/logo-real1.png"

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <img src={logo} alt="TrevTech Logo" />
        <h2> Music</h2>
      </div>

      <nav>
        <NavLink 
          to="/home" 
          className={({ isActive }) => isActive ? "active" : ""}
        >
          🏠 Home
        </NavLink>

        {/* <NavLink 
          to="/search" 
          className={({ isActive }) => isActive ? "active" : ""}
        >
          🔍 Search
        </NavLink> */}

        <NavLink 
          to="/explore" 
          className={({ isActive }) => isActive ? "active" : ""}
        >
          🔥 Explore
        </NavLink>
      </nav>
    </aside>
  )
}