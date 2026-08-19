// src/components/MovieGrid/MovieGrid.jsx

import React from 'react';
import MovieCard from '../MovieCard/MovieCard';

// This component displays a grid of movie cards
// It's reusable and can be used on any page that shows movie lists
function MovieGrid({ 
  movies, 
  title = null, 
  emptyMessage = 'No movies found',
  columns = null 
}) {
  // If there are no movies, show an empty state
  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">
          {emptyMessage}
        </p>
      </div>
    );
  }

  // Determine the grid columns based on props or use responsive defaults
  // If columns is provided, use it; otherwise use responsive classes
  const gridClasses = columns 
    ? `grid grid-cols-${columns} gap-4` 
    : 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6';

  return (
    <div>
      {/* Optional title */}
      {title && (
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
          {title}
        </h2>
      )}
      
      {/* Grid of movie cards */}
      <div className={gridClasses}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieGrid;