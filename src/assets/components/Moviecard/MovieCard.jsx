// src/components/MovieCard/MovieCard.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getImageUrl } from '../../services/movieApi';

// This component displays a single movie as a card
// Clicking the card navigates to the movie details page
function MovieCard({ movie }) {
  // useNavigate gives us navigation capability
  const navigate = useNavigate();

  // Destructure the movie object
  const {
    title,
    poster_path,
    vote_average,
    release_date,
    id
  } = movie;

  // Format the rating to one decimal place
  const rating = vote_average ? vote_average.toFixed(1) : 'N/A';
  
  // Get the year from the release date
  const year = release_date ? release_date.substring(0, 4) : '';

  // Handle click on the movie card
  const handleCardClick = () => {
    // Navigate to the movie details page using the movie ID
    navigate(`/movie/${id}`);
  };

  return (
    // Clickable div that acts as a card
    <div 
      onClick={handleCardClick}
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:z-10"
    >
      {/* Movie poster image */}
      <div className="relative">
        <img
          src={getImageUrl(poster_path)}
          alt={`${title} poster`}
          className="w-full h-auto"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
          }}
        />
        
        {/* Rating badge */}
        <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded-full text-sm font-semibold">
          ★ {rating}
        </div>
        
        {/* Hover overlay with "View Details" text */}
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
          <span className="text-white text-sm font-semibold opacity-0 hover:opacity-100 transition-opacity duration-300">
            View Details →
          </span>
        </div>
      </div>
      
      {/* Movie information section */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white truncate">
          {title}
        </h3>
        
        <div className="flex justify-between items-center mt-2">
          <span className="text-gray-600 dark:text-gray-300 text-sm">
            {year || 'Year N/A'}
          </span>
          <span className="text-gray-600 dark:text-gray-300 text-sm">
            🎬 Movie
          </span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;