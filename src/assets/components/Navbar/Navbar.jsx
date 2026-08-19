// src/components/Navbar/Navbar.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../SearchBar/SearchBar';

// This component creates the main navigation bar
// It includes logo, search, and mobile hamburger menu
function Navbar() {
  // State for mobile menu toggle (open/closed)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Toggle the mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close the mobile menu when a link is clicked
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Navigate to home when logo is clicked
  const goHome = () => {
    navigate('/');
    closeMenu();
  };

  return (
    <nav className="bg-gray-800 dark:bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Left side: Logo and brand */}
          <div className="flex items-center space-x-4">
            <button
              onClick={goHome}
              className="text-2xl font-bold hover:text-blue-400 transition-colors flex items-center"
            >
              <span className="mr-2">🎬</span>
              <span className="hidden sm:inline">MovieApp</span>
            </button>
          </div>

          {/* Center: Search bar - hidden on mobile, shown on larger screens */}
          <div className="hidden md:flex flex-grow max-w-xl mx-4">
            <SearchBar />
          </div>

          {/* Right side: Navigation links and mobile menu button */}
          <div className="flex items-center space-x-4">
            {/* Desktop navigation links */}
            <div className="hidden md:flex items-center space-x-4">
              <Link 
                to="/" 
                className="hover:text-blue-400 transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/search" 
                className="hover:text-blue-400 transition-colors"
              >
                Search
              </Link>
            </div>

            {/* Mobile menu button (hamburger) */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-700 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`block w-full h-0.5 bg-white transition-transform duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}></span>
                <span className={`block w-full h-0.5 bg-white transition-opacity duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}></span>
                <span className={`block w-full h-0.5 bg-white transition-transform duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu - shows when hamburger is clicked */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 space-y-4 border-t border-gray-700">
            {/* Mobile search bar */}
            <div className="px-2">
              <SearchBar />
            </div>
            
            {/* Mobile navigation links */}
            <div className="flex flex-col space-y-3 px-2">
              <Link 
                to="/" 
                onClick={closeMenu}
                className="hover:text-blue-400 transition-colors py-2"
              >
                🏠 Home
              </Link>
              <Link 
                to="/search" 
                onClick={closeMenu}
                className="hover:text-blue-400 transition-colors py-2"
              >
                🔍 Search
              </Link>
              <Link 
                to="/" 
                onClick={closeMenu}
                className="hover:text-blue-400 transition-colors py-2 text-sm text-gray-400"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;