import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGame } from '../state/GameContext.jsx';
import { profile } from '../data/profile.js';
import { DESTINATIONS } from '../data/destinations.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

// The Explorer Passport: identity page, visa stamps, souvenir shelf, travel journal.
export default function Passport() {
  const game = useGame();
  const { state, badgeCount } = game;
  const open = state.passportOpen;
  const bookRef = useRef();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (open && !reduced && bookRef.current) {
      gsap.fromTo(bookRef.current, { y: 50, opacity: 0, rotateX: -8 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.55, ease: 'back.out(1.5)' });
    }
  }, [open, reduced]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') game.closePassport(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game]);

  return (
    <>
      <button id="passport-fab" aria-haspopup="dialog" onClick={() => { game.openPassport(); game.badge('passport'); }}>
        📔 PASSPORT <span className="badge-n">{badgeCount}</span>
      </button>

      <div id="passport" className={open ? 'open' : ''} role="dialog" aria-modal="true" aria-label="Explorer passport">
        <div className="veil" onClick={() => game.closePassport()} />
        <div className="pp-book" ref={bookRef}>
          <div className="pp-head">
            <div>
              <h2>World Explorer Passport</h2>
              <div className="sub">REPUBLIC OF CURIOSITY · NO. AD-2026</div>
            </div>
            <button className="pp-close" onClick={() => game.closePassport()}>CLOSE ✕</button>
          </div>

          <div className="pp-grid">
            <div className="pp-photo">{profile.initials}</div>
            <div className="pp-id">
              <div><b>PASSENGER</b> — {profile.name}</div>
              <div><b>OCCUPATION</b> — {profile.title}</div>
              <div><b>ISSUED</b> — {profile.location} · <b>STATUS</b> — Boarding</div>
              <div><b>SEEKING</b> — {profile.seeking.join(' · ')}</div>
            </div>
          </div>

          <div className="pp-sec">VISA STAMPS</div>
          <div className="stamp-grid">
            {DESTINATIONS.map((d, i) => (
              <div
                key={d.id}
                className={`stamp ${state.visited.has(d.id) ? 'got' : ''}`}
                style={{ '--ps': d.accent, '--rot': `${(i % 2 ? 1 : -1) * (4 + i)}deg` }}
              >
                <span className="big">{d.stampIcon}</span>{d.name.toUpperCase()}
              </div>
            ))}
          </div>

          <div className="pp-sec">SOUVENIR SHELF</div>
          <div className="souvenir-shelf">
            {DESTINATIONS.map((d) => (
              <div key={d.id} className={`souv ${state.souvenirs.has(d.id) ? 'got' : ''}`} title={`${d.souvenir.name} — ${d.name}`}>
                {d.souvenir.icon}
              </div>
            ))}
          </div>

          <div className="pp-sec">TRAVEL JOURNAL</div>
          <div id="journal">
            {state.journal.map((entry, i) => (
              <div key={i}><span className="jt">{entry.t}</span>{entry.msg}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
