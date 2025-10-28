import { useState, useEffect } from "react"
import axios from "axios"

//Endereço do endpoint da API
const API_URL = "https://limeiraweb.com.br/api/tarefas"

export default function TarefasSimples() {
    const [listaDeTarefas, setListaDeTarefas] = useState([])
    const [novaTarefa, setNovaTarefa] = useState("")

    //Função para leitura dos dados da API
    async function carregarTarefas(){
        const resultado  = await axios.get(API_URL)
        setListaDeTarefas(resultado.data)
        //console.log(resultado.data)
    }
    
    // Será executado no carregamento da página 
    //Leitura das tarefas do LocalStorage
    useEffect(() => {
        carregarTarefas()
        
    },[])

    // O segundo parâmetro [] indica que este código será executado somente uma vez
    //Quando a página for carregada
    
    //useState mantem os dados na pagina mas não mantem apos a atualização 
    
    //useEffect mantem na págia / Executar sempre que listadetarefas for alterada

    //Persistir os dados localmente 


    async function adicionarTarefa() {
        // console.log(novatarefa)
        if (novaTarefa.trim() == "") {       //caso não for digitado nada
            return
        }
       await axios.post(API_URL,{
        nome: novaTarefa,
        status: "novo",
       })
       setNovaTarefa("")                // limpa o campo de nova tarefa
       carregarTarefas()                //atualiza a lista de tarefa
    }

    async function removerTarefa(id) {
      await axios.delete(`${API_URL}/${id}`)
      carregarTarefas()
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h1 className="text-center mb-4">Tarefas API</h1>

            <div className="input-group mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Digite a nova tarefa"
                    value={novaTarefa}
                    onChange={(e) => setNovaTarefa(e.target.value)}
                />
                <button className="btn btn-primary" onClick={adicionarTarefa}>
                    Adicionar
                </button>
                
            </div>

            <ul className="list-group">
                {listaDeTarefas.length == 0 && (
                    < li className="list-group-item text-center text-muted">
                        Nenhuma tarefa adicionada
                    </li>
                )}
                {listaDeTarefas.map((tarefa) => (
                    <li
                        key={tarefa.id}
                        className="list-group-item d-flex justify-content-between"
                    >
                        {tarefa.nome}
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => removerTarefa(tarefa.id)}
                        >Remover</button>

                    </li>
                ))}

                {/* (key) elemento chave */}
                {/* (map) ele pega lista de tarefas e vai dar lup */}
                {/* (length) define a quantidade de itens no array */}

                {/* <li class="list-group-item">An item</li> */}

            </ul>
        </div>
    )

}


