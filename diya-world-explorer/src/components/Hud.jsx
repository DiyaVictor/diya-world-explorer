import { useGame } from '../state/GameContext.jsx';
import ProgressRing from './ProgressRing.jsx';
import SoundToggle from './SoundToggle.jsx';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

// Persistent flight HUD: rank, XP (animated), world %, completion ring, sound.
export default function Hud({ audio }) {
  const { state, rank, completion } = useGame();
  const reduced = useReducedMotion();
  const [xp, setXp] = useState(state.xp);
  const prev = useRef(state.xp);

  useEffect(() => {
    if (reduced) { setXp(state.xp); prev.current = state.xp; return; }
    const obj = { v: prev.current };
    const tw = gsap.to(obj, { v: state.xp, duration: 0.8, ease: 'power2.out', onUpdate: () => setXp(Math.round(obj.v)) });
    prev.current = state.xp;
    return () => tw.kill();
  }, [state.xp, reduced]);

  return (
    <header id="hud">
      <a className="hud-logo" href="#hero">&lt;/&gt; ANSLEY <b>DIYA</b></a>
      <div className="hud-right" aria-live="polite">
        <div className="hud-pill hide-sm"><span className="lab">RANK</span><span className="val">{rank}</span></div>
        <div className="hud-pill"><span className="lab">XP</span><span className="val">{xp}</span></div>
        <div className="hud-pill hide-sm"><span className="lab">WORLD</span><span className="val">{completion}%</span></div>
        <ProgressRing />
        <SoundToggle audio={audio} />
      </div>
    </header>
  );
}
