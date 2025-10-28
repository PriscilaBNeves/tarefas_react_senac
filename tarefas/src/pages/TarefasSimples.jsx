import { useState, useEffect } from "react"
export default function TarefasSimples() {

    const [listaDeTarefas, setListaDeTarefas] = useState([])
    const [novaTarefa, setNovaTarefa] = useState("")

    //Leitura das tarefas do LocalStorage
    useEffect(() => {
        const tarefasSalvas = localStorage.getItem("tarefasSimples")
        if (tarefasSalvas){
            setListaDeTarefas(JSON.parse(tarefasSalvas))
        }
    },[])

    // O segundo parâmetro [] indica que este código será executado somente uma vez
    //Quando a página for carregada
    
    //useState mantem os dados na pagina mas não mantem apos a atualização 
    
    //useEffect mantem na págia / Executar sempre que listadetarefas for alterada

    //Persistir os dados localmente 

    useEffect(() => {
        if (listaDeTarefas.length > 0){
            // Como listaDeTarefas é um array em JS, o JSON.stringify
            //é usado para converter em formato texto (Json)
            localStorage.setItem("tarefasSimples", JSON.stringify(listaDeTarefas))
        }
        
    },[listaDeTarefas])

    function adicionarTarefa() {
        // console.log(novatarefa)
        if (novaTarefa.trim() == "") {       //caso não for digitado nada
            return
        }
        // se foi digitado um texto válido
        //Cria um novo array com as tarefas antigas + a nova tarefa
        setListaDeTarefas([...listaDeTarefas, novaTarefa])
        setNovaTarefa("")           // Limpar o campo de digitação
    }

    function removerTarefa(index) {
        // Cria uma nova lista sem a tarefa que está no índece recebido
        const listaAtualizada = listaDeTarefas.filter((tarefa, i) => {
            //Mantém todas as tarefas cujo índece é diferente do index
            return i != index
        })
        // Atualiza o estado com a nova lista
        setListaDeTarefas(listaAtualizada)
    }

    function ordenarTarefas() {
        const listaOrdenada = [...listaDeTarefas].sort((a, b) => a.localeCompare(b))     //(sort) ordena o nome 
        setListaDeTarefas(listaOrdenada)
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h1 className="text-center mb-4">Tarefas simples</h1>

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
                <button className="btn btn-warning btn-sm" onClick={ordenarTarefas}>
                    Ordenar tarefas
                </button>
            </div>

            <ul className="list-group">
                {listaDeTarefas.length == 0 && (
                    < li className="list-group-item text-center text-muted">
                        Nenhuma tarefa adicionada
                    </li>
                )}
                {listaDeTarefas.map((tarefa, posicaoNoIndex) => (
                    <li
                        key={posicaoNoIndex}
                        className="list-group-item d-flex justify-content-between"
                    >
                        {tarefa}
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => removerTarefa(posicaoNoIndex)}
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


