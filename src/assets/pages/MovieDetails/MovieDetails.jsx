// src/pages/MovieDetails/MovieDetails.jsx (simplified)

import React from 'react';
import { useParams } from 'react-router-dom';
import { useMovieDetails } from '../../hooks/useMovies';
import { formatDate, formatRuntime, formatNumber } from '../../utils/helpers';
import { getImageUrl } from '../../services/movieApi';
import Loading from '../../components/Loading/Loading';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';

function MovieDetails() {
  const { id } = useParams();
  const { movie, isLoading, error } = useMovieDetails(id);

  if (isLoading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return <ErrorMessage message="Movie not found" />;

  return (
    <div className="container mx-auto px-4 py-8 fade-in">
      {/* Backdrop */}
      {movie.backdrop_path && (
        <div className="relative mb-8 rounded-xl overflow-hidden">
          <img
            src={getImageUrl(movie.backdrop_path, 'original')}
            alt={`${movie.title} backdrop`}
            className="w-full h-auto max-h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Poster */}
        <div className="md:col-span-1">
          <img
            src={getImageUrl(movie.poster_path, 'w500')}
            alt={`${movie.title} poster`}
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        {/* Details */}
        <div className="md:col-span-2">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-2">
            {movie.title}
          </h1>
          
          {movie.tagline && (
            <p className="text-lg text-gray-600 dark:text-gray-400 italic mb-4">
              "{movie.tagline}"
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
              ★ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
            </span>
            <span className="text-gray-600 dark:text-gray-300">
              {formatNumber(movie.vote_count)} votes
            </span>
            <span className="text-gray-600 dark:text-gray-300">
              {formatDate(movie.release_date)}
            </span>
            <span className="text-gray-600 dark:text-gray-300">
              {formatRuntime(movie.runtime)}
            </span>
          </div>

          {/* Genres */}
          {movie.genres && movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          {/* Overview */}
          {movie.overview && (
            <div className="mb-4">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                Overview
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {movie.overview}
              </p>
            </div>
          )}

          {/* Additional details using helpers */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            {movie.original_language && (
              <div>
                <span className="text-gray-500 dark:text-gray-400">Language: </span>
                <span className="text-gray-700 dark:text-gray-300">
                  {movie.original_language.toUpperCase()}
                </span>
              </div>
            )}
            {movie.status && (
              <div>
                <span className="text-gray-500 dark:text-gray-400">Status: </span>
                <span className="text-gray-700 dark:text-gray-300">{movie.status}</span>
              </div>
            )}
            {movie.budget > 0 && (
              <div>
                <span className="text-gray-500 dark:text-gray-400">Budget: </span>
                <span className="text-gray-700 dark:text-gray-300">
                  ${formatNumber(movie.budget)}
                </span>
              </div>
            )}
            {movie.revenue > 0 && (
              <div>
                <span className="text-gray-500 dark:text-gray-400">Revenue: </span>
                <span className="text-gray-700 dark:text-gray-300">
                  ${formatNumber(movie.revenue)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;