import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegistroObservacion from "./pages/RegistroObservacion";
import ConsultarObservaciones from "./pages/ConsultarObservaciones";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegistroObservacion />} />
        <Route path="/consultar" element={<ConsultarObservaciones />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;