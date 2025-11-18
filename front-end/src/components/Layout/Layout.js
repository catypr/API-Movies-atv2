// src/components/Layout/Layout.js
import { useState, useEffect } from 'react';
import MovieCard from '../Movie/MovieCard';
import { getAllMovies } from '../../services/movieAPI';
import styles from './Layout.module.css';

const MovieListLayout = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Chamada à nova função de serviço
        const moviesData = await getAllMovies();
        setMovies(moviesData || []);
      } catch (err) {
        console.error('Erro no componente:', err);
        setError('Ops! Não foi possível carregar os filmes. Tente mais tarde.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <section className={styles.section}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Carregando catálogo...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.section}>
        <div className={styles.errorContainer}>
          <p className={styles.errorMessage}>{error}</p>
          <button  
            onClick={() => window.location.reload()}  
            className={styles.retryButton}
          >
            Tentar Novamente
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Filmes em Destaque</h2>
        
        {movies.length > 0 ? (
          <div className={styles.grid}>
            {movies.map((movie, index) => (
              // Usando `_id` se existir, senão usa o `index`
              <MovieCard key={movie._id || index} movie={movie} /> 
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>Nenhum filme encontrado na base de dados.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MovieListLayout;