import styles from './MovieCard.module.css';

const MovieCard = ({ movie }) => {
  const { title, year, genre, director, classification, plataform } = movie;
  const formatClassificationClass = (cls) => {
    if (typeof cls === 'string' && cls.toUpperCase() === 'L') {
      return 'L';
    }
    return String(cls);
  };

  const classificationClass = formatClassificationClass(classification);

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.year}>{year}</span>
      </div>
      
      <div className={styles.cardBody}>
        <div className={styles.infoItem}>
          <span className={styles.label}>Diretor:</span>
          <span className={styles.value}>{director || 'Desconhecido'}</span>
        </div>
        
        <div className={styles.infoItem}>
          <span className={styles.label}>Gênero:</span>
          <span className={styles.value}>{genre}</span>
        </div>
        
        <div className={styles.infoItem}>
          <span className={styles.label}>Plataforma:</span>
          <span className={styles.plataform}>
            {plataform}
          </span>
        </div>

        <div className={styles.infoItem}>
          <span className={styles.label}>Classificação:</span>

          <span className={`${styles.rating} ${styles[`rating${classificationClass}`]}`}>
            {classification}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;