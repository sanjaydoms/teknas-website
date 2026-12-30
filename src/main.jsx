import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// The private leads area is downloaded only when it is opened.
const CrmApp = lazy(() => import('./crm/CrmApp.jsx'));
const isCrm = /^\/crm(\/|$)/.test(window.location.pathname);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isCrm ? (
      <Suspense fallback={null}>
        <CrmApp />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>
);
