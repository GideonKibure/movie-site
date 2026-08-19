// src/pages/Home/Home.jsx

import React from 'react';
import { useCategoryMovies } from '../../hooks/useMovies';
import MovieGrid from '../../components/MovieGrid/MovieGrid';
import Loading from '../../components/Loading/Loading';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

function Home() {
  // Use our custom hooks for each category
  const { 
    movies: popular, 
    isLoading: popularLoading, 
    error: popularError 
  } = useCategoryMovies('popular');
  
  const { 
    movies: topRated, 
    isLoading: topRatedLoading, 
    error: topRatedError 
  } = useCategoryMovies('top_rated');
  
  const { 
    movies: upcoming, 
    isLoading: upcomingLoading, 
    error: upcomingError 
  } = useCategoryMovies('upcoming');

  // If any category is loading, show loading state
  if (popularLoading || topRatedLoading || upcomingLoading) {
    return <Loading />;
  }

  // If any category has an error, show error
  if (popularError || topRatedError || upcomingError) {
    return <ErrorMessage message="Failed to load movies. Please try again." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
          Welcome to Movie Discovery
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Explore popular, top-rated, and upcoming movies
        </p>
      </div>

      {/* Movie sections using MovieGrid */}
      <div className="space-y-12">
        <MovieGrid 
          movies={popular} 
          title="🔥 Popular Movies" 
          emptyMessage="No popular movies found"
        />
        
        <MovieGrid 
          movies={topRated} 
          title="⭐ Top Rated Movies"
          emptyMessage="No top rated movies found"
        />
        
        <MovieGrid 
          movies={upcoming} 
          title="📅 Upcoming Movies"
          emptyMessage="No upcoming movies found"
        />
      </div>
    </div>
  );
}

export default Home;