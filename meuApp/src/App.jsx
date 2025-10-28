import Formularios from "./pages/Formularios";
import Lista from "./pages/lista";
import AppContatos from "./pages/AppContatos";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom" 

export default function App(){

  // Criar a estrutura de rotas de navegação
  return (
    <Router>
      <div className="container pt-3">
        <nav className="text-center">
          <Link to="/" className="btn btn-outline-secondary btn-sm me-3">App Contatos</Link>
          <Link to="/formularios" className="btn btn-outline-primary btn-sm me-3">Formulários</Link>
          <Link to="/lista" className="btn btn-outline-primary btn-sm me-3">Lista</Link>
        </nav>
        <Routes>
          <Route path="/" element={<AppContatos />} />
          <Route path="/formularios" element={<Formularios />} />
          <Route path="/lista" element={<Lista />} />
        </Routes>
      </div>
    </Router>
  )
}