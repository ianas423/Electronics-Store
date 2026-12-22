import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/global.css';

// Support direct /admin URL on Vercel & custom domains with HashRouter
if (window.location.pathname.toLowerCase().endsWith('/admin') && !window.location.hash) {
  const basePath = window.location.pathname.slice(0, -6);
  window.location.replace(`${basePath}/#/admin${window.location.search}`);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
