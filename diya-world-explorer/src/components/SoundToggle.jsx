import { useState } from 'react';
import { useGame } from '../state/GameContext.jsx';

export default function SoundToggle({ audio }) {
  const game = useGame();
  const [on, setOn] = useState(false);
  return (
    <button
      className={`hud-btn ${on ? 'on' : ''}`}
      aria-pressed={on}
      title="Toggle ambient sound"
      onClick={() => { const next = audio?.toggle(); setOn(!!next); game.journal(`Ambient sound: ${next ? 'on' : 'off'}`); }}
    >
      <span className="dot" />SOUND
    </button>
  );
}
