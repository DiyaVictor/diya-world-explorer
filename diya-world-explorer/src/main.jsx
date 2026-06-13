import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { GameProvider } from './state/GameContext.jsx';
import './styles/global.css';

// Welcome toast fires after the provider is alive.
function Boot() {
  React.useEffect(() => {
    const id = setTimeout(() => {
      window.dispatchEvent(new CustomEvent('explorer:boot'));
    }, 1600);
    return () => clearTimeout(id);
  }, []);
  return <App />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GameProvider>
      <Boot />
    </GameProvider>
  </React.StrictMode>
);
