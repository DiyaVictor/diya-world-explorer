import { useGame } from '../state/GameContext.jsx';
import { DESTINATIONS } from '../data/destinations.js';

// Right-rail destination tracker. Hovering a stop spins the globe toward it.
export default function Itinerary() {
  const { state } = useGame();
  const items = [
    { id: 'hero', label: 'Departure · The Globe', lng: null },
    ...DESTINATIONS.map((d) => ({ id: d.id, label: `${d.name} — ${d.theme}`, lng: d.lng })),
  ];
  return (
    <nav id="itinerary" aria-label="Destinations">
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          data-d={it.id}
          className={`${state.visited.has(it.id) ? 'visited' : ''} ${state.activeDest === it.id ? 'active' : ''}`}
          onMouseEnter={() => { if (it.lng != null) window.dispatchEvent(new CustomEvent('globe:focus', { detail: { lng: it.lng } })); }}
        >
          <span>{it.label}</span>
        </a>
      ))}
    </nav>
  );
}
