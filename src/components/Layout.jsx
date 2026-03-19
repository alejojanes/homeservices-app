import { NavLink, useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";

export default function Layout({ children }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="d-flex">

      {/* 🔥 SIDEBAR */}
      <div
        className="bg-dark text-white p-3"
        style={{ width: "250px", minHeight: "100vh" }}
      >
        <h4 className="mb-4">Home Services</h4>

        <ul className="nav flex-column">

          <li className="nav-item mb-2">
            <NavLink
              to="/workers"
              className={({ isActive }) =>
                "nav-link " + (isActive ? "bg-secondary text-white rounded" : "text-white")
              }
            >
              👷 Trabajadores
            </NavLink>            
          </li>

          <li className="nav-item mb-2">
            <NavLink
              to="/services"
              className={({ isActive }) =>
                "nav-link " + (isActive ? "bg-secondary text-white rounded" : "text-white")
              }
            >
              🛠️ Servicios
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink
              to="/jobs"
              className={({ isActive }) =>
                "nav-link " + (isActive ? "bg-secondary text-white rounded" : "text-white")
              }
            >
              📋 Trabajos
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                "nav-link " + (isActive ? "bg-secondary text-white rounded" : "text-white")
              }
            >
              👤 Perfil
            </NavLink>
          </li>

        </ul>

        <hr />

        <button
          className="btn btn-outline-light w-100"
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>
      </div>

      {/* Contenido */}
      <div className="flex-grow-1 p-3">
        <Outlet />
      </div>

    </div>
  );
}