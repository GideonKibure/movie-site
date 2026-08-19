// src/components/SearchBar/SearchBar.jsx

import React, { useState } from 'react';
// useNavigate allows us to programmatically navigate to another page
import { useNavigate } from 'react-router-dom';

// This component creates a search bar for finding movies
function SearchBar() {
  // State to store what the user types
  // searchTerm: the current text in the input field
  // setSearchTerm: function to update searchTerm
  const [searchTerm, setSearchTerm] = useState('');
  
  // useNavigate gives us a function to change the URL
  // It's like telling the browser "go to this page"
  const navigate = useNavigate();

  // This function runs when the user submits the search form
  const handleSubmit = (event) => {
    // Prevent the page from refreshing (default form behavior)
    event.preventDefault();
    
    // Trim removes extra spaces from the beginning and end
    const trimmedSearch = searchTerm.trim();
    
    // If the search term is empty, don't do anything
    if (trimmedSearch === '') {
      return;
    }
    
    // Navigate to the search results page with the search term
    // Example: if user types "batman", go to /search?q=batman
    navigate(`/search?q=${encodeURIComponent(trimmedSearch)}`);
    
    // Optional: Clear the search bar after submission
    // setSearchTerm('');
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto"
    >
      <div className="relative flex items-center">
        {/* Search input field */}
        <input
          // The current value of the input
          value={searchTerm}
          // Update searchTerm when the user types
          onChange={(event) => setSearchTerm(event.target.value)}
          // Type "search" gives a clean input with no autocorrect
          type="search"
          placeholder="Search for a movie..."
          className="w-full px-4 py-2 pr-12 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        
        {/* Search button */}
        <button
          type="submit"
          className="absolute right-2 px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          {/* Magnifying glass emoji as search icon */}
          🔍
        </button>
      </div>
    </form>
  );
}

export default SearchBar;