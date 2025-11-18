import Head from 'next/head';
import Header from '../components/Layout/Header';
import MovieListLayout from '../components/Layout/Layout'; 

export default function Home() {
  return (
    <>
      <Head>
        <title>Catálogo de Filmes | Seu Cinema Pessoal</title>
        <meta name="description" content="Um catálogo moderno de filmes feito com Next.js" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" /> 
      </Head>
      
      <main>
        <Header />
        <MovieListLayout /> 
      </main>
    </>
  );
}