import { useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

// Glass card with cursor-tracking glow and 3D tilt. Falls back gracefully.
export default function TiltCard({ as: Tag = 'div', className = '', children, glow = true, ...rest }) {
  const ref = useRef();
  const reduced = useReducedMotion();

  const onMove = (e) => {
    if (reduced) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    if (glow) { el.style.setProperty('--mx', `${px * 100}%`); el.style.setProperty('--my', `${py * 100}%`); }
    gsap.to(el, { rotationY: (px - 0.5) * 8, rotationX: (0.5 - py) * 8, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
  };
  const onLeave = () => { if (!reduced) gsap.to(ref.current, { rotationX: 0, rotationY: 0, duration: 0.7, ease: 'elastic.out(1,0.5)' }); };

  return (
    <Tag ref={ref} className={`card ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </Tag>
  );
}
