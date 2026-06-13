import { useEffect, useState, useRef } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { burst } from '../lib/burst.js';

// Listens to the game's lastEvent and shows transient toasts. Achievement
// events also trigger a celebratory burst near the top of the screen.
export default function Toasts() {
  const { state } = useGame();
  const [items, setItems] = useState([]);
  const idRef = useRef(0);
  const seen = useRef(null);

  useEffect(() => {
    const ev = state.lastEvent;
    if (!ev || ev === seen.current) return;
    seen.current = ev;
    const id = ++idRef.current;
    setItems((cur) => [...cur, { id, ...ev }]);
    if (ev.kind === 'badge' || ev.kind === 'secret') burst(window.innerWidth / 2, 90, 18);
    const t = setTimeout(() => setItems((cur) => cur.filter((x) => x.id !== id)), 3800);
    return () => clearTimeout(t);
  }, [state.lastEvent]);

  return (
    <div id="toasts" aria-live="polite">
      {items.map((it) => (
        <div className="toast" key={it.id}>
          <span className="ico">{it.icon}</span>
          <div><div className="t">{it.title}</div><div className="d">{it.desc}</div></div>
        </div>
      ))}
    </div>
  );
}
