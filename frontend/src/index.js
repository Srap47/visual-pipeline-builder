/**
 * index.js
 * Application entry point. Mounts the React app to the DOM root element.
 * Wraps the app with React.StrictMode for development checks.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Initialize React root and render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
