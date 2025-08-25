import React, { useEffect, useState } from 'react';

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    const dados = localStorage.getItem('favoritos');
    if (dados) {
      setFavoritos(JSON.parse(dados));
    }
  }, []);

  const remover = (id) => {
    const novaLista = favoritos.filter((f) => f.id !== id);
    setFavoritos(novaLista);
    localStorage.setItem('favoritos', JSON.stringify(novaLista));
  };

  return (
    <div className="favoritos-container">
      <h2>Meus Favoritos</h2>
      {favoritos.length === 0 ? (
        <p>Você ainda não adicionou nenhum filme.</p>
      ) : (
        favoritos.map((filme) => (
          <div key={filme.id} className="filme">
            <h3>{filme.title}</h3>
            <button onClick={() => remover(filme.id)}>Remover</button>
          </div>
        ))
      )}
    </div>
  );
}