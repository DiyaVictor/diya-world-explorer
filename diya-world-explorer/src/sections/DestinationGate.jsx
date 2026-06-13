import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocalClock } from '../hooks/useLocalClock.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(ScrollTrigger);

// The cinematic "now arriving" card between sections: parallax skyline layers,
// city title fly-in, live local time and weather. `art` is a render-prop for
// the city's bespoke SVG silhouette.
export default function DestinationGate({ dest, art }) {
  const ref = useRef();
  const time = useLocalClock(dest.tz);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const g = ref.current;
    const city = g.querySelector('.gate-city');
    const coord = g.querySelector('.gate-coord');
    const meta = g.querySelector('.gate-meta');
    const tl = gsap.timeline({ scrollTrigger: { trigger: g, start: 'top 70%' } });
    tl.fromTo(coord, { opacity: 0, letterSpacing: '0.9em' }, { opacity: 1, letterSpacing: '0.35em', duration: 1, ease: 'expo.out' })
      .fromTo(city, { opacity: 0, scale: 1.25, filter: 'blur(14px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }, '-=0.7')
      .fromTo(meta, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.6');

    const layers = g.querySelectorAll('svg');
    const triggers = [];
    layers.forEach((svg, i) => {
      const tw = gsap.fromTo(svg, { yPercent: 55 - i * 14 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: true } });
      if (tw.scrollTrigger) triggers.push(tw.scrollTrigger);
    });
    return () => { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); triggers.forEach((t) => t.kill()); };
  }, [reduced]);

  // split the city name so the second half can be accented
  const name = dest.name.toUpperCase();
  const split = Math.ceil(name.length / 2);

  return (
    <div className="gate" data-gate={dest.id} id={`gate-${dest.id}`} ref={ref}>
      <div className="gate-art" aria-hidden="true">{art}</div>
      <div className="gate-inner">
        <p className="gate-coord">
          {dest.lat.toFixed(4)}° {dest.lat >= 0 ? 'N' : 'S'} · {Math.abs(dest.lng).toFixed(4)}° {dest.lng >= 0 ? 'E' : 'W'} · STOP {String(dest.stop).padStart(2, '0')} / 06
        </p>
        <h2 className="gate-city">{name.slice(0, split)}<em>{name.slice(split)}</em></h2>
        <div className="gate-meta">
          <span className="local-time">LOCAL {time}</span>
          <span>{dest.weatherLabel}</span>
          <span>{dest.theme.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
