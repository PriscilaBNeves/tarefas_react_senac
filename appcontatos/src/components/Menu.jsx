import { Link } from "react-router-dom"

export default function Lista() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container">
                <Link className="navbar-brand" to="/">App Contatos</Link>
                     <div className="navbar-nav">
                        <Link className="nav-link" to= "/">Contatos</Link>
                        <Link className="nav-link" to="/novo">Formulário</Link>
                </div>
            </div>
        </nav>
    )
}