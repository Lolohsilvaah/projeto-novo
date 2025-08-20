import React, { useState } from 'react';
import './ListaCompras.css';

const ListaCompras = () => {
  const [item, setItem] = useState('');
  const [lista, setLista] = useState([]);

  const adicionarItem = () => {
    if (item.trim() !== '') {
      setLista([...lista, item]);
      setItem('');
    }
  };

  return (
    <div className="container">
      <h2>🛒 Lista de Compras</h2>
      <input
        type="text"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        placeholder="Digite um item"
      />
      <button onClick={adicionarItem}>Adicionar</button>

      <p>Números de itens: {lista.length}</p>

      <ul>
        {lista.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
};

export default ListaCompras;
