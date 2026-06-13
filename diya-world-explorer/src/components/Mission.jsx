import { useEffect, useRef, useState } from 'react';
import { useGame } from '../state/GameContext.jsx';
import Counter from './Counter.jsx';
import { burst } from '../lib/burst.js';

// A project presented as an unlockable "expedition": blurred/locked until it
// scrolls into view, with an expandable architecture blueprint.
export default function Mission({ project }) {
  const game = useGame();
  const [locked, setLocked] = useState(true);
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        setTimeout(() => {
          setLocked(false);
          const r = el.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + 40, 10);
        }, 350);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <article className={`mission card ${locked ? 'locked' : ''} ${open ? 'open' : ''} rv`} ref={ref}>
      <div className="lock-veil"><span>🔒</span><span>APPROACHING…</span></div>
      <div className="m-blur">
        <div className="m-top">
          <span className="m-code">{project.code}</span>
          <span className="m-status">{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="m-desc">{project.desc}</p>
        <div className="m-tags">{project.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        <div className="m-metrics">
          {project.metrics.map((m, i) => (
            <div className="m-metric" key={i}>
              <div className="v">{m.count != null
                ? <Counter to={m.count} prefix={m.prefix || ''} suffix={m.suffix || ''} />
                : m.v}</div>
              <div className="k">{m.k}</div>
            </div>
          ))}
        </div>
        <div className="m-deep"><div className="arch">{renderArch(project.arch)}</div></div>
        <div className="m-actions">
          <button
            className="deep-btn"
            aria-expanded={open}
            onClick={() => { const next = !open; setOpen(next); if (next) game.badge('blueprint'); }}
          >
            {open ? 'CLOSE ▴' : 'BLUEPRINT ▾'}
          </button>
          {project.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
          ))}
        </div>
      </div>
    </article>
  );
}

// Bold the key nodes (wrapped in the data as plain text with known tokens).
function renderArch(text) {
  return text.split('\n').map((line, i) => <div key={i}>{line}</div>);
}
