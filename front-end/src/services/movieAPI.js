const API_BASE_URL = 'http://localhost:4000'; 

export async function getAllMovies() {
  try {
    const response = await fetch(`${API_BASE_URL}/movies`); 

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const data = await response.json();
    return data.movies || data; 
  } catch (error) {
    console.error('Erro ao buscar filmes:', error);
    throw error;
  }
}

