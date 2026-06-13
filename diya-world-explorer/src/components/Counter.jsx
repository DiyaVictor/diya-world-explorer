import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

gsap.registerPlugin(ScrollTrigger);

// Counts up to `to` when scrolled into view.
export default function Counter({ to, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef();
  const reduced = useReducedMotion();
  const [val, setVal] = useState(reduced ? to : 0);

  useEffect(() => {
    if (reduced) { setVal(to); return; }
    const el = ref.current;
    const obj = { v: 0 };
    const st = ScrollTrigger.create({
      trigger: el, start: 'top 80%', once: true,
      onEnter: () => gsap.to(obj, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => setVal(obj.v) }),
    });
    return () => st.kill();
  }, [to, reduced]);

  return <span ref={ref}>{prefix}{Number(val).toFixed(decimals)}{suffix}</span>;
}
