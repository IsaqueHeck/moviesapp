import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function Detalhes() {
  const { id } = useParams();
  const [filme, setFilme] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const buscarDetalhes = async () => {
      try {
        const resposta = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_KEY}&language=pt-BR`);
        const dados = await resposta.json();
        setFilme(dados);
      } catch (erro) {
        console.error("Erro ao buscar detalhes:", erro);
      } finally {
        setLoading(false);
      }
    };

    buscarDetalhes();
  }, [id]);

  if (loading) return <p>Carregando...</p>;
  if (!filme) return <p>Filme não encontrado.</p>;

  return (
    <div className="detalhes-container">
      <h2>{filme.title}</h2>
      <p><strong>Sinopse:</strong> {filme.overview}</p>
      <p><strong>Nota:</strong> {filme.vote_average}</p>
      <p><strong>Lançamento:</strong> {filme.release_date}</p>
    </div>
  );
}