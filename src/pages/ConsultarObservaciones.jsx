import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { obtenerObservaciones } from "../services/observaciones.service";
import { obtenerAprendices } from "../services/aprendices.service";

export default function ConsultarObservaciones() {

  const [observaciones, setObservaciones] = useState([]);
  const [aprendices, setAprendices] = useState([]);

  const [filtros, setFiltros] = useState({
    id_aprendiz: "",
    tipo: "",
    fecha_inicio: "",
    fecha_fin: ""
  });

  useEffect(() => {
    cargarAprendices();
    cargarObservaciones();
  }, []);

  const cargarAprendices = async () => {
    const data = await obtenerAprendices();
    setAprendices(Array.isArray(data) ? data : []);
  };

  const cargarObservaciones = async () => {
    try {
      const data = await obtenerObservaciones(filtros);
      setObservaciones(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setObservaciones([]);
    }
  };

  const handleChange = (e) => {
    setFiltros({ ...filtros, [e.target.name]: e.target.value });
  };

  const handleBuscar = (e) => {
    e.preventDefault();
    cargarObservaciones();
  };

  return (
    <Layout>
      <div className="card">
        <h2>Consultar Observaciones</h2>

        {/* FILTROS */}
        <form onSubmit={handleBuscar}>

          <select name="id_aprendiz" onChange={handleChange}>
            <option value="">Todos los aprendices</option>
            {aprendices.map((a) => (
              <option key={a.id_aprendiz} value={a.id_aprendiz}>
                {a.nombre}
              </option>
            ))}
          </select>

          <select name="tipo" onChange={handleChange}>
            <option value="">Todos los tipos</option>
            <option value="ACADEMICA">Académica</option>
            <option value="CONVIVENCIAL">Convivencial</option>
          </select>

          {/* 🔥 NUEVO: rango de fechas */}
          <input type="date" name="fecha_inicio" onChange={handleChange} />
          <input type="date" name="fecha_fin" onChange={handleChange} />

          <button>Buscar</button>
        </form>

        <br />

        {/* TABLA */}
        <table border="1" width="100%">
          <thead>
            <tr>
              <th>Aprendiz</th>
              <th>Tipo</th>
              <th>Severidad</th>
              <th>Descripción</th>
              <th>Fecha</th>
              <th>Instructor</th>
            </tr>
          </thead>

          <tbody>
            {observaciones.length > 0 ? (
              observaciones.map((o) => (
                <tr key={o.id_observacion}>
                  {/* 🔥 YA NO USAMOS IDs */}
                  <td>{o.aprendiz}</td>
                  <td>{o.tipo_observacion}</td>
                  <td>{o.severidad}</td>
                  <td>{o.descripcion}</td>
                  <td>{o.fecha_observacion}</td>
                  <td>{o.instructor}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No hay observaciones</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
