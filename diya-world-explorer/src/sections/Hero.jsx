import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile } from '../data/profile.js';
import MagneticButton from '../components/MagneticButton.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useGame } from '../state/GameContext.jsx';

// Departure lounge: animated name, boarding pass, CTAs. The globe lives in the
// fixed canvas behind this; a DOM tooltip mirrors globe pin hovers.
export default function Hero() {
  const reduced = useReducedMotion();
  const nameRef = useRef();
  const game = useGame();
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const el = nameRef.current;
    const letters = el.querySelectorAll('.ch');
    if (reduced) return;
    gsap.set(['.hero-eyebrow', '.hero-sub', '.bpass', '.hero-cta', '.scroll-hint'], { opacity: 0, y: 18 });
    gsap.set(letters, { yPercent: 120, rotateZ: 6 });
    const tl = gsap.timeline({ delay: 0.35 });
    tl.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.7 })
      .to(letters, { yPercent: 0, rotateZ: 0, duration: 1.1, ease: 'expo.out', stagger: 0.045 }, '-=0.3')
      .to('.hero-sub', { opacity: 1, y: 0, duration: 0.7 }, '-=0.6')
      .to('.bpass', { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.4)' }, '-=0.4')
      .to('.hero-cta', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .to('.scroll-hint', { opacity: 1, y: 0, duration: 0.6 }, '-=0.3');
    return () => tl.kill();
  }, [reduced]);

  // globe hover tooltip bridge
  useEffect(() => {
    const onHover = (e) => setTip(e.detail);
    window.addEventListener('globe:hover', onHover);
    return () => window.removeEventListener('globe:hover', onHover);
  }, []);

  const letters = [...profile.name].map((c, i) => (c === ' '
    ? <span className="sp" key={i}>&nbsp;</span>
    : <span className="ch" key={i}>{c}</span>));

  return (
    <section id="hero" aria-label="Departure — interactive globe">
      {tip && (
        <div className="globe-tip" style={{ left: tip.x + 12, top: tip.y - 12, opacity: 1 }}>
          ✈ {tip.id.toUpperCase()} — CLICK TO FLY
        </div>
      )}
      <div className="hero-inner">
        <p className="hero-eyebrow">Now boarding · World Explorer One <span className="blink">▮</span></p>
        <h1 className="hero-name" ref={nameRef} aria-label={profile.name}>{letters}</h1>
        <p className="hero-sub">
          The <b>Software Engineer</b> Next Door — full-stack &amp; <b>Generative AI</b> builder.<br />
          Six destinations. One career. Spin the globe or scroll to depart.
        </p>
        <div className="bpass" role="presentation">
          <div className="seg"><div className="k">PASSENGER</div><div className="v">DIYA / ANSLEY</div></div>
          <div className="seg"><div className="k">FLIGHT</div><div className="v"><em>AD-2026</em></div></div>
          <div className="seg"><div className="k">FROM</div><div className="v">BLR · EARTH</div></div>
          <div className="seg"><div className="k">TO</div><div className="v"><em>EVERYWHERE</em></div></div>
          <div className="seg"><div className="k">SEAT</div><div className="v">1A · WINDOW</div></div>
        </div>
        <div className="hero-cta">
          <MagneticButton className="btn btn-primary" href="#tokyo">Begin Boarding ↓</MagneticButton>
          <MagneticButton className="btn btn-ghost" href="#iceland">Code Me Maybe?</MagneticButton>
        </div>
      </div>
      <div className="scroll-hint">Scroll to depart<div className="line" /></div>
    </section>
  );
}
