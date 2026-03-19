import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { Link } from "react-router-dom";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    setError(null);
    setLoading(true);

    try {
      const response = await api("/auth/login", "POST", {
        email,
        password,
      });

      // 👇 Ajusta según tu backend
      localStorage.setItem("token", response.access_token);

      navigate("/workers");

    } catch (err) {
      console.error(err);
      setError("Credenciales inválidas");
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundImage: "url('/collage-login.png')",
        backgroundSize: "cover"
      }}
    >

      <div className="card p-4 shadow" style={{ width: "400px" }}>

        <h3 className="text-center mb-4" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>  Home Service App </h3>

        {/* ❌ Error */}
        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        {/* 📝 Form */}
        <form onSubmit={handleLogin}>

          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input
              type="email"
              className="form-control"
              placeholder="ejemplo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="false"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Ingresando..." : "Ingresar"}
          </button>

        </form>

        <p className="text-center mt-3">
          ¿No tienes cuenta? <Link to="/user">Regístrate</Link>
        </p>

      </div>
    </div>
  );
}