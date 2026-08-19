// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import SearchResults from './pages/SearchResults/SearchResults';
import MovieDetails from './pages/MovieDetails/MovieDetails';

// This is the main App component
// It sets up the layout and routing for the entire website
function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      {/* Navbar - appears on every page */}
      <Navbar />
      
      {/* Main content - changes based on the URL */}
      <main className="flex-grow">
        <Routes>
          {/* Home page - / */}
          <Route path="/" element={<Home />} />
          
          {/* Search results - /search?q=query */}
          <Route path="/search" element={<SearchResults />} />
          
          {/* Movie details - /movie/:id */}
          <Route path="/movie/:id" element={<MovieDetails />} />
          
          {/* 404 page - if no route matches */}
          <Route 
            path="*" 
            element={
              <div className="container mx-auto px-4 py-12 text-center">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                  404 - Page Not Found
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  The page you're looking for doesn't exist.
                </p>
              </div>
            } 
          />
        </Routes>
      </main>
      
      {/* Footer - appears on every page */}
      <Footer />
    </div>
  );
}

export default App;