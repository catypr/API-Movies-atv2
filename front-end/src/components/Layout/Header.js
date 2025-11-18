import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <h1 className={styles.title}>
            <span role="img" aria-label="Claquete">🎬</span> Seu Catálogo de <span>Filmes</span>
        </h1>
        <p className={styles.subtitle}>Descubra, explore e divirta-se!</p>
      </div>
    </header>
  );
};

export default Header;