
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"

export default function Formulario() {
    //Armazenar a lista de livros
    const [contatos, setContatos] = useState([])

    //Será executado quando a página for caregada 
    useEffect(() => {
        carregarContatos()
    }, [])

    //função para buscar a lista de livros do backend
    const carregarContatos = async () => {
        const resposta = await api.get("/contatos")
        setContatos(resposta.data)
    }

    const ordenar = () => {
        const contatosOrdenados = [...contatos].sort((a, b) =>
            a.nome.localeCompare(b.nome)
        )
        setContatos(contatosOrdenados)
    }

    return (
        <div className="container card p-0 mt-5">
            <div className="card-header bg-primary-subtle text-center">
                <h4>Lista de Contatos</h4>

            </div>
            <div className="card-body">
                <div>
                    <button className="btn btn-outline-primary btn-sm " onClick={ordenar}>
                        Ordenar
                    </button>
                </div>

                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nome</th>
                            <th>Whatsapp</th>
                            <th>E-mail</th>
                        </tr>
                    </thead>
                    <tbody>
                        {contatos.map((contatos) => (
                            <tr key={contatos.id}>
                                <td>{contatos.id}</td>
                                <td>{contatos.nome}</td>
                                <td>{contatos.whatsapp}</td>
                                <td>{contatos.email}</td>
                                <td>
                                    <div className="btn-group">
                                        <Link className="btn btn-sm btn-primary me-2" to={`/editar/${contatos.id}`}>
                                            Editar
                                        </Link>
                                        <button className="btn btn-sm btn-danger me-2">
                                            Excluir
                                        </button>

                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
