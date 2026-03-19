import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="w-100">

        <span className="navbar-brand">Home Services</span>

        <div className="collapse navbar-collapse">

          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/workers">Trabajadores</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services">Servicios</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/jobs">Trabajos</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/profile">Perfil</Link>
            </li>

          </ul>

          <button className="btn btn-outline-light" onClick={handleLogout}>
            Cerrar sesión
          </button>

        </div>
      </div>
    </nav>
  );
}