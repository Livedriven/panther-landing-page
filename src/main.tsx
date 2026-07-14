import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './app/style/global.css';
import App from './app/App.tsx';
import GlobalTransition from './app/components/GlobalTransition/GlobalTransition.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <GlobalTransition/>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
