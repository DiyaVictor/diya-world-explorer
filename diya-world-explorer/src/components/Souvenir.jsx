import { useRef, useState } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { DEST_MAP } from '../data/destinations.js';
import { burst } from '../lib/burst.js';

// A floating collectible hidden in a section. Click to add it to the passport.
export default function Souvenir({ dest, style }) {
  const game = useGame();
  const [taken, setTaken] = useState(game.state.souvenirs.has(dest));
  const ref = useRef();
  const d = DEST_MAP[dest];

  const onGrab = (e) => {
    if (taken) return;
    setTaken(true);
    game.collectSouvenir(dest);
    burst(e.clientX, e.clientY, 16, d.accent);
  };

  return (
    <button
      ref={ref}
      className={`souvenir-spot ${taken ? 'taken' : ''}`}
      style={style}
      onClick={onGrab}
      aria-label={`Collect souvenir: ${d.souvenir.name}`}
      title={`Collect: ${d.souvenir.name}`}
    >
      {d.souvenir.icon}
    </button>
  );
}
