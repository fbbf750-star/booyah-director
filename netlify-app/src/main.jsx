import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

window.addEventListener('unhandledrejection', (e) => {
  const msg = e?.reason?.message || '';

  const ignore = [
    'auth/network-request-failed',
    'Failed to fetch',
    'NetworkError',
    'Load failed',
    'The user is not authenticated',
  ];

  if (ignore.some(s => msg.includes(s))) {
    e.preventDefault();
    return;
  }

  if (import.meta.env.DEV) {
    console.warn('[UnhandledPromise]', e.reason);
  }

  e.preventDefault();
});

window.addEventListener('error', (e) => {
  const msg = e?.message || '';

  if (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('ChunkLoadError') ||
    msg.includes('Loading chunk') ||
    msg.includes('Importing a module script failed')
  ) {
    if (!sessionStorage.getItem('_chunk_reload')) {
      sessionStorage.setItem('_chunk_reload', '1');
      window.location.reload();
    }
  }
});

window.addEventListener('load', () => {
  sessionStorage.removeItem('_chunk_reload');
});

const rootEl = document.getElementById('root');

if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <ErrorBoundary label="APP">
      <App />
    </ErrorBoundary>
  );
} else {
  document.body.innerHTML = 'NEXOVERLAYS FAILED TO START';
}
