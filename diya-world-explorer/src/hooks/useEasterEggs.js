import { useEffect } from 'react';
import gsap from 'gsap';
import { useGame } from '../state/GameContext.jsx';
import { useReducedMotion } from './useReducedMotion.js';
import { burst } from '../lib/burst.js';

const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

// Konami code -> hue-rotate "first class upgrade"; typing "diya" -> name badge;
// exploring after midnight -> Night Owl.
export function useEasterEggs() {
  const game = useGame();
  const reduced = useReducedMotion();

  useEffect(() => {
    let kIdx = 0;
    let typed = '';
    const onKey = (e) => {
      kIdx = e.key === KONAMI[kIdx] ? kIdx + 1 : (e.key === KONAMI[0] ? 1 : 0);
      if (kIdx === KONAMI.length) {
        kIdx = 0;
        game.badge('konami');
        if (!reduced) {
          gsap.fromTo('body', { filter: 'hue-rotate(0deg)' }, { filter: 'hue-rotate(360deg)', duration: 2, ease: 'none', clearProps: 'filter' });
          for (let i = 0; i < 6; i++) setTimeout(() => burst(Math.random() * innerWidth, Math.random() * innerHeight, 16), i * 180);
        }
      }
      typed = (typed + (e.key || '').toLowerCase()).slice(-4);
      if (typed === 'diya') {
        game.badge('name');
        game.flashMood('celebrate');
        if (!reduced) gsap.fromTo('.hero-name .ch', { y: 0 }, { y: -14, duration: 0.25, stagger: 0.04, yoyo: true, repeat: 1, ease: 'power2.inOut' });
      }
    };
    window.addEventListener('keydown', onKey);

    // Night owl
    const h = new Date().getHours();
    if (h >= 0 && h < 5) setTimeout(() => game.badge('nightowl'), 4000);

    return () => window.removeEventListener('keydown', onKey);
  }, [game, reduced]);
}
