import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { toast } from "react-toastify";

export default function User() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    lastname: "",
    email: "",
    password: "",
    phone: "",
    role: "CLIENT",
    description: "",
    experienceYears: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setError("");

  try {
    console.log('Nombre '+form.name);
    // ✅ 1. Crear usuario
    const userResponse = await api("/users", "POST", {
        name: form.name,
        lastname: form.lastname,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role
        });

    // 👇 importante: obtener ID del usuario creado
    const userId = userResponse.id;

    // ✅ 2. Crear worker profile si aplica
    if (form.role === "WORKER") {
      await api("/workers", "POST", {
        userId: userId,
        description: form.description,
        experienceYears: Number(form.experienceYears)
        });
    }
    toast.success("Usuario registrado correctamente ✅");

    navigate("/");

  } catch (err) {
    console.error(err);
    toast.error("Error al registrar usuario");
  } finally {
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

      <form
        onSubmit={handleSubmit}
        className="p-4 shadow rounded bg-white"
        style={{ width: "420px" }}
      >

        <button type="button" className="btn btn-link mb-3 p-0" onClick={() => navigate("/")}>
            ← Volver a iniciar sesión
        </button>

        <h3 className="text-center mb-4">Registro de Usuario</h3>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        <input
          className="form-control mb-3"
          placeholder="Nombre"
          name="name"
          value={form.name}
          onChange={handleChange}
          autoComplete="false"
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Apellido"
          name="lastname"
          value={form.lastname}
          onChange={handleChange}
          autoComplete="false"
          required
        />

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Correo"
          name="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="false"
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Telefono"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          autoComplete="false"
          required
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Contraseña"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <select
          className="form-control mb-3"
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="CLIENT">Cliente</option>
          <option value="WORKER">Trabajador</option>
        </select>

        {/* 🔥 CAMPOS DINÁMICOS */}
        {form.role === "WORKER" && (
          <>
            <input
              className="form-control mb-3"
              placeholder="Descripción del servicio"
              name="description"
              value={form.description}
              onChange={handleChange}
              autoComplete="false"
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Años de experiencia"
              name="experienceYears"
              value={form.experienceYears}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Registrando..." : "Registrarse"}
        </button>

      </form>
    </div>
  );
}