import React, { useState } from 'react';

function Contador() {
  const [contador, setContador] = useState(0);
  const [nome,setNome] = useState("João")

  setNome((prevNome) => (prevNome === 'Maria' ? 'João' : 'Maria'));
  

  

  return (
    <div>
      <h2>Contador: {contador}</h2>
      <button onClick={() => setContador(contador +1)}>Adicionar</button>
      <button onClick={() => setContador(contador -1)}>Remover</button>
      <button onClick={() => setContador(0)}>Resetar</button>

      <h2>Nome: { "Maria"}</h2>
      <button onClick={handleTroca}>
        Trocar para {nome === 'Maria' ? 'João' : 'Maria'}
      </button>




    </div>
  );
}

  

export default Contador;
