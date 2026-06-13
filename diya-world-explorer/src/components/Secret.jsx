import { useState } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { burst } from '../lib/burst.js';

// A tiny, easy-to-miss hotspot — a "secret location". Finding all of them
// unlocks the Cartographer achievement.
export default function Secret({ id, label, accent = '#d9b36a', style, children = '·' }) {
  const game = useGame();
  const [found, setFound] = useState(game.state.secrets.has(id));
  return (
    <button
      className={`secret-spot ${found ? 'found' : ''}`}
      style={style}
      aria-label={found ? `Secret found: ${label}` : 'A faint something…'}
      onClick={(e) => { if (found) return; setFound(true); game.findSecret(id, label); burst(e.clientX, e.clientY, 22, accent); }}
    >
      {found ? '🔍' : children}
    </button>
  );
}
