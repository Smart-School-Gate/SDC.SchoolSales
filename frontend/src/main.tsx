
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const startAnalytics = () => {
  void import('./firebase').then((module) => module.initializeFirebaseAnalytics());
};

if (typeof window.requestIdleCallback === 'function') {
  window.requestIdleCallback(startAnalytics);
} else {
  setTimeout(startAnalytics, 1500);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
