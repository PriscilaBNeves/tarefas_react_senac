import { useState } from "react"

export default function Calculadora() {
    const [primeiro, setPrimeiro] = useState('')
    const [segundo, setSegundo] = useState('')
    const [resultado, setResultado] = useState(null)
   

    // console.log(primeiro, segundo)
    const somar = () => {setResultado (parseFloat(primeiro) + parseFloat(segundo)) 
        // realizar a soma de primeiro + segundo e mostrar o resultado
        //parseFloat /converter uma string em numero fracionado(se nao tiver uma variavel numerica tem q colocar ele entender como numero ) 
    }
    const multiplicar = () => { setResultado(parseFloat(primeiro) * parseFloat(segundo))}

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h1 className="text-center mb-4">Calculadora</h1>
            <input
                type="number"
                className="me-2"
                value={primeiro}
                onChange={(e) => setPrimeiro(e.target.value)}
                />
            <input
                type="number"
                className="me-2"
                value={segundo}
                onChange={(e) => setSegundo(e.target.value)}
            />
           <div className = "text-center mb-4" >
            <button className="text-center ms-4" onClick={somar}>Somar</button>
            <button className="text-center ms-4" onClick={multiplicar}> Multiplicar</button>
            </div>

            <div>Resultado:{resultado}</div>
            


        </div>
    )
}