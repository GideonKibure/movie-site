// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Find the root element in the HTML
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps catch common mistakes
  <React.StrictMode>
    {/* BrowserRouter enables routing in our app */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);