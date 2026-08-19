// src/components/ErrorMessage/ErrorMessage.jsx

import React from 'react';

// This component shows an error message with a visual icon
// It's used when something goes wrong with the API or the app
function ErrorMessage({ 
  message = 'Something went wrong', 
  onRetry = null 
}) {
  return (
    <div className="flex flex-col justify-center items-center min-h-[400px] p-4">
      {/* Error icon */}
      <div className="text-6xl mb-4">
        ⚠️
      </div>
      
      {/* Error message */}
      <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">
        Oops!
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-center max-w-md">
        {message}
      </p>
      
      {/* Retry button - only shown if onRetry is provided */}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;