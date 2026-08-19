// src/components/Footer/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';

// This component appears at the bottom of every page
// It contains copyright info and useful links
function Footer() {
  // Get the current year for the copyright notice
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-gray-300 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Brand and description */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-3">
              🎬 MovieApp
            </h3>
            <p className="text-sm text-gray-400">
              Discover and explore movies from around the world. 
              Powered by The Movie Database (TMDB) API.
            </p>
          </div>
          
          {/* Column 2: Quick links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-white transition-colors">
                  Search
                </Link>
              </li>
              <li>
                <a 
                  href="https://www.themoviedb.org" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  TMDB
                </a>
              </li>
            </ul>
          </div>
          
          {/* Column 3: About and social */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">
              About
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">
                Built with React &amp; Tailwind CSS
              </li>
              <li className="text-gray-400">
                Data from TMDB API
              </li>
              <li className="text-gray-400">
                {currentYear} &copy; All rights reserved
              </li>
            </ul>
          </div>
          
        </div>
        
        {/* Bottom bar with attribution */}
        <div className="border-t border-gray-700 mt-6 pt-6 text-center text-sm text-gray-500">
          <p>
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;