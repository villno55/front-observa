import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { crearObservacion } from "../services/observaciones.service";
import { obtenerAprendices } from "../services/aprendices.service";
import { useNavigate } from "react-router-dom";

export default function RegistroObservacion() {
  const navigate = useNavigate();

  const [aprendices, setAprendices] = useState([]);

  const [form, setForm] = useState({
    id_aprendiz: "",
    id_instructor: 1,
    tipo_observacion: "",
    severidad: "",
    descripcion: "",
  });

  useEffect(() => {
    cargarAprendices();
  }, []);

  const cargarAprendices = async () => {
    try {
      const data = await obtenerAprendices();

      console.log("Aprendices:", data);

      setAprendices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error cargando aprendices", error);
      setAprendices([]);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.id_aprendiz) {
      alert("Debe seleccionar un aprendiz");
      return;
    }

    try {
      await crearObservacion(form);

      alert("Guardado correctamente");

      setForm({
        id_aprendiz: "",
        id_instructor: 1,
        tipo_observacion: "",
        severidad: "",
        descripcion: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error al guardar");
    }
  };

  return (
    <Layout>
      <div className="card">
        <h2>Registrar Observación</h2>

        <form onSubmit={handleSubmit}>
          {/* 👇 CORREGIDO: nombres y apellidos */}
          <label>Aprendiz</label>
          <select
            name="id_aprendiz"
            value={form.id_aprendiz}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione</option>

            {aprendices.length > 0 ? (
              aprendices.map((a) => (
                <option key={a.id_aprendiz} value={a.id_aprendiz}>
                  {a.nombres} {a.apellidos}
                </option>
              ))
            ) : (
              <option disabled>No hay aprendices</option>
            )}
          </select>

          <label>Tipo</label>
          <select
            name="tipo_observacion"
            value={form.tipo_observacion}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione</option>
            <option value="ACADEMICA">Académica</option>
            <option value="CONVIVENCIAL">Convivencial</option>
          </select>

          <label>Severidad</label>
          <select
            name="severidad"
            value={form.severidad}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione</option>
            <option value="LEVE">Leve</option>
            <option value="MODERADA">Moderada</option>
            <option value="GRAVE">Grave</option>
          </select>

          <label>Descripción</label>
          <textarea
            name="descripcion"
            rows="6"
            value={form.descripcion}
            onChange={handleChange}
            required
          />

          <br /><br />

          <button className="primary">Guardar</button>

          <button
            type="button"
            className="secondary"
            onClick={() => navigate("/consultar")}
          >
            Ir a consultar
          </button>
        </form>
      </div>
    </Layout>
  );
}
