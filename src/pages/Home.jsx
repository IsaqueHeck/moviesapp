import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_TMDB_KEY;

const Home = () => {
  const [query, setQuery] = useState('');
  const [filmes, setFilmes] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  const navigate = useNavigate();

  const buscarFilmes = async (page = 1) => {
    if (!query) return;

    setLoading(true);
    setErro('');
    try {
      const resposta = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
        params: {
          api_key: API_KEY,
          query: query,
          page: page,
          language: 'pt-BR',
        },
      });

      setFilmes(resposta.data.results);
      setPagina(page);
    } catch (e) {
      setErro('Erro ao buscar filmes.');
    }
    setLoading(false);
  };

  const favoritar = (filme) => {
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    if (!favoritos.find((f) => f.id === filme.id)) {
      favoritos.push(filme);
      localStorage.setItem('favoritos', JSON.stringify(favoritos));
      alert('Filme adicionado aos favoritos!');
    } else {
      alert('Filme já está nos favoritos.');
    }
  };

  return (
    <div>
      <h1>Buscar Filmes</h1>
      <input
        type="text"
        placeholder="Digite o nome do filme"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={() => buscarFilmes()}>Buscar</button>

      {loading && <p>Carregando...</p>}
      {erro && <p>{erro}</p>}

      <div>
        {filmes.map((filme) => (
  <div key={filme.id} className="filme">
    {filme.poster_path && (
      <img
        src={`https://image.tmdb.org/t/p/w200${filme.poster_path}`}
        alt={filme.title}
      />
    )}
    <h3>{filme.title} ({filme.release_date?.slice(0, 4)})</h3>
    <button onClick={() => navigate(`/detalhes/${filme.id}`)}>Ver Detalhes</button>
    <button onClick={() => favoritar(filme)}>Favoritar</button>
    </div>
    ))}
        
     </div>

      {filmes.length > 0 && (
        <div>
          <button onClick={() => buscarFilmes(pagina - 1)} disabled={pagina === 1}>
            Anterior
          </button>
          <button onClick={() => buscarFilmes(pagina + 1)}>Próxima</button>
        </div>
      )}
    </div>
  );
};

export default Home;