import { useEffect, useState } from "react";
import { api } from "../api/client";

export default function Services() {

  const [services, setServices] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔄 Cargar servicios
  const fetchServices = async () => {
    try {
      const data = await api("/services");
      setServices(data || []);
    } catch (err) {
      console.error(err);
      setError("Error cargando servicios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // ➕ Crear servicio
  const handleCreate = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("El nombre es obligatorio");
      return;
    }

    try {
      await api("/services", "POST", { title, description });

      setTitle("");
      setDescription("");

      fetchServices();

    } catch (err) {
      console.error(err);
      alert("Error creando servicio");
    }
  };

  if (loading) return <p>Cargando servicios...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Servicios</h2>

      {/* 📝 Formulario */}
      <form onSubmit={handleCreate} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nombre del servicio"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <button type="submit" style={{ marginLeft: "10px" }}>
          Crear
        </button>
      </form>
        <br></br>
      {/* 📊 Tabla */}
      {services.length === 0 ? (
        <p>No hay servicios</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th>ID</th>
              <th>Título</th>
              <th>Descripción</th>
            </tr>
          </thead>

          <tbody>
            {services.map((s) => (
              <tr key={s.id} style={{ textAlign: "left" }}>
                <td>{s.id}</td>
                <td>{s.title}</td>
                <td>{s.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}