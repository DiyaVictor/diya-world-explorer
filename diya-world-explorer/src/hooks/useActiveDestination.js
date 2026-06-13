import { useEffect } from 'react';
import { useGame } from '../state/GameContext.jsx';
import { DEST_MAP } from '../data/destinations.js';

// Observes destination <section>s and gates; updates active destination,
// stamps visas, and drives the body[data-dest] palette + audio/weather.
export function useActiveDestination(audio, weather) {
  const game = useGame();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-dest-section]'));
    const gates = Array.from(document.querySelectorAll('[data-gate]'));

    const apply = (id) => {
      document.body.dataset.dest = id;
      game.setActive(id);
      const d = DEST_MAP[id];
      audio?.to(id === 'hero' ? 'hero' : d?.audio);
      weather?.set(id === 'hero' ? null : d?.weather);
    };

    const secObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.dataset.destSection;
        apply(id);
        game.visit(id);
      });
    }, { threshold: 0.22 });

    // Gates flip the palette a little earlier for a seamless "approach".
    const gateObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) apply(en.target.dataset.gate); });
    }, { threshold: 0.4 });

    sections.forEach((s) => secObs.observe(s));
    gates.forEach((g) => gateObs.observe(g));

    const onScroll = () => { if (window.scrollY < window.innerHeight * 0.45) apply('hero'); };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => { secObs.disconnect(); gateObs.disconnect(); window.removeEventListener('scroll', onScroll); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audio, weather]);
}
