import { useEffect } from 'react';
import { useGame } from '../state/GameContext.jsx';

// Bridges globe pin clicks (window 'explorer:flyto') to smooth scroll + badge.
export function useFlyTo() {
  const game = useGame();
  useEffect(() => {
    const onFly = (e) => {
      const id = e.detail.id;
      const target = document.getElementById(id);
      if (target) {
        game.journal(`Globe: plotted course to ${id}`);
        game.badge('navigator');
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('explorer:flyto', onFly);
    return () => window.removeEventListener('explorer:flyto', onFly);
  }, [game]);
}
