
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Static hosts can append a slash when serving a route's index.html.
if (location.pathname.length > 1 && location.pathname.endsWith('/')) {
  history.replaceState(history.state, '', location.pathname.slice(0, -1) + location.search + location.hash);
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
