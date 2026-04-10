import { useNavigate } from "react-router-dom";
import "../styles.css";

export default function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>SIMA</h2>
        <button onClick={() => navigate("/")}>Observador</button>
        <button>Configuraciones</button>
      </div>

      <div className="main">
        {children}
      </div>
    </div>
  );
}