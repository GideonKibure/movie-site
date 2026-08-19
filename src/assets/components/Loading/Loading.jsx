// src/components/Loading/Loading.jsx

import React from 'react';

// This component shows a loading spinner or message
// It's used whenever we're waiting for data from the API
function Loading({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col justify-center items-center min-h-[400px]">
      {/* Spinner animation */}
      <div className="relative">
        {/* Outer ring */}
        <div className="w-12 h-12 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
        {/* Inner spinning ring */}
        <div className="w-12 h-12 border-4 border-blue-600 dark:border-blue-400 rounded-full border-t-transparent animate-spin absolute top-0 left-0"></div>
      </div>
      
      {/* Loading message */}
      <p className="mt-4 text-gray-600 dark:text-gray-300 text-center">
        {message}
      </p>
    </div>
  );
}

export default Loading;