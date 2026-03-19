import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Star, Toolbox } from "lucide-react";
import { Tooltip } from "flowbite-react";

export default function Workers() {

  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    api("/workers")
      .then(setWorkers)
      .catch(err => console.error("ERROR AL OBTENER WORKERS:", err));
  }, []);

  const handleAssignService = (worker) => {
    console.log("Asignar servicio a:", worker);
    // Aquí luego puedes abrir un modal o redirigir
  };

  const handleRateWorker = (worker) => {
    console.log("Calificar servicio:", worker);
    // Aquí luego puedes abrir un modal de calificación
  };

  return (
    <div className="w-100">
      <h2 className="mb-4">Operarios</h2>

      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">

          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Experiencia</th>
              <th>Rating</th>
              <th>Verificado</th>
              <th className="text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {workers.length > 0 ? (
              workers.map((w, index) => (
                <tr key={w.id}>
                  <td>{index + 1}</td>
                  <td>{w.user?.name} {w.user?.lastname}</td>
                  <td>{w.description}</td>
                  <td>{w.experienceYears} años</td>
                  <td>⭐ {w.rating ?? 0}</td>
                  <td>
                    {w.verified ? (
                      <span className="badge bg-success">Sí</span>
                    ) : (
                      <span className="badge bg-secondary">No</span>
                    )}
                  </td>

                  {/* 🔥 COLUMNA ACCIONES */}
                  <td className="text-center">
                    <div className="d-flex justify-content-center gap-2">
                      <Tooltip content="Asignar Servicio" animation="duration-500">
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleAssignService(w)}
                      >
                        <Toolbox size={30} className="me-1" />
                      </button>
                      </Tooltip>
                      <Tooltip content="Calificar Servicio" animation="duration-500">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => handleRateWorker(w)}
                        accessKey="Hola"
                      >
                        <Star size={30} className="me-1" tooltip="true"/>
                      </button>
                      </Tooltip>

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No hay trabajadores disponibles
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}