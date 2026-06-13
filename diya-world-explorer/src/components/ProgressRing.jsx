import { useGame } from '../state/GameContext.jsx';

// Circular world-completion indicator for the HUD.
export default function ProgressRing() {
  const { completion } = useGame();
  const C = 75.4; // 2πr, r=12
  return (
    <svg id="progress-ring" viewBox="0 0 30 30" aria-label={`World ${completion}% explored`}>
      <circle className="track" cx="15" cy="15" r="12" />
      <circle className="fill" cx="15" cy="15" r="12" style={{ strokeDashoffset: C * (1 - completion / 100) }} />
    </svg>
  );
}
