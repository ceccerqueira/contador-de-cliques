import { useState } from "react";

const Contador = () => {
  const [totalizador, setTotalizador] = useState(0);

  const incrementar = () => {
    setTotalizador(totalizadorAnterior => totalizadorAnterior + 1);
  }

  return (
    <div className="container">
        <div className="contador">
        <h1 className="titulo">Contador de cliques</h1>
        <div className="contador-display">{totalizador}</div>
        <button onClick={incrementar}>+</button>
    </div>
    </div>
    
  );
}

export default Contador;