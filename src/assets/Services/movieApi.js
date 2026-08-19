// src/services/movieApi.js

// This file handles all communication with The Movie Database (TMDB) API.

const BASE_URL = 'https://api.themoviedb.org/3';

// Get the API key from environment variables
// Vite uses import.meta.env for environment variables
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// Check if the API key is set
if (!API_KEY) {
  console.error('⚠️ TMDB API Key is missing!');
  console.error('Please create a .env file with VITE_TMDB_API_KEY=your_key');
}

// Export functions...
export const fetchMoviesByCategory = async (category) => {
  try {
    const url = `${BASE_URL}/movie/${category}?api_key=${API_KEY}&language=en-US&page=1`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw error;
  }
};

export const searchMovies = async (searchTerm) => {
  try {
    if (!searchTerm.trim()) {
      return [];
    }
    
    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&language=en-US&page=1`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Search API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw error;
  }
};

export const fetchMovieDetails = async (movieId) => {
  try {
    const url = `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Movie details API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw error;
  }
};

export const getImageUrl = (path, size = 'w500') => {
  if (!path) {
    return 'https://via.placeholder.com/500x750?text=No+Image';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};