// src/hooks/useMovies.js

import { useState, useEffect } from 'react';
import { fetchMoviesByCategory, searchMovies, fetchMovieDetails } from '../services/movieApi';

// This is a custom hook for fetching movie data
// It handles loading, error, and data states automatically
// This keeps our components clean and focused on the UI

// Hook for fetching movies by category (popular, top_rated, etc.)
export function useCategoryMovies(category) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Reset state when the category changes
    setIsLoading(true);
    setError(null);
    
    const fetchMovies = async () => {
      try {
        const data = await fetchMoviesByCategory(category);
        setMovies(data);
      } catch (err) {
        console.error(`Error fetching ${category} movies:`, err);
        setError(`Failed to load ${category} movies.`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [category]); // Re-run when the category changes

  // Return the state values so components can use them
  return { movies, isLoading, error };
}

// Hook for searching movies
export function useSearchMovies(query) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If there's no query, reset and return
    if (!query) {
      setMovies([]);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    const fetchSearchResults = async () => {
      try {
        const data = await searchMovies(query);
        setMovies(data);
      } catch (err) {
        console.error('Error searching movies:', err);
        setError('Failed to search for movies.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]); // Re-run when the query changes

  return { movies, isLoading, error };
}

// Hook for fetching a single movie details
export function useMovieDetails(movieId) {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) {
      setError('Movie ID is required');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    const fetchDetails = async () => {
      try {
        const data = await fetchMovieDetails(movieId);
        setMovie(data);
      } catch (err) {
        console.error('Error fetching movie details:', err);
        setError('Failed to load movie details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [movieId]); // Re-run when the movieId changes

  return { movie, isLoading, error };
}