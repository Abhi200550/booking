import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';
import { configured } from './config';
const App = lazy(() => import('./App.tsx'));
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {configured ? <Suspense fallback={<p>Loading trains…</p>}><App /></Suspense> : <p>Booking is unavailable. Configure the Supabase URL and public key.</p>}
  </StrictMode>
);
