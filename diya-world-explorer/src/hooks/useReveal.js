import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion.js';

gsap.registerPlugin(ScrollTrigger);

// Scroll-reveal for any element carrying the `.rv` class. Idempotent across mounts.
export function useReveal(rootRef, deps = []) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const root = rootRef?.current || document;
    const items = root.querySelectorAll('.rv');
    if (reduced) {
      items.forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; });
      return;
    }
    const triggers = [];
    items.forEach((el) => {
      const tween = gsap.fromTo(
        el,
        { opacity: 0, y: 46, skewY: 1.5, filter: 'blur(6px)' },
        { opacity: 1, y: 0, skewY: 0, filter: 'blur(0px)', duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' } }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });
    return () => triggers.forEach((t) => t.kill());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
}
