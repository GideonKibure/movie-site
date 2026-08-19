// src/pages/SearchResults/SearchResults.jsx

import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSearchMovies } from '../../hooks/useMovies';
import MovieGrid from '../../components/MovieGrid/MovieGrid';
import Loading from '../../components/Loading/Loading';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  const { movies, isLoading, error } = useSearchMovies(query);

  if (isLoading) {
    return <Loading message={`Searching for "${query}"...`} />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!query || movies.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-4">
          {query ? 'No movies found' : 'Search for a movie'}
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          {query 
            ? `We couldn't find any movies matching "${query}"` 
            : 'Type a movie name in the search bar above'}
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Search Results for "{query}"
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Found {movies.length} movie{movies.length !== 1 ? 's' : ''}
        </p>
      </div>

      <MovieGrid movies={movies} emptyMessage="No movies found" />
    </div>
  );
}

export default SearchResults;