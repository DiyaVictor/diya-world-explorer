import { useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion.js';

// Magnetic CTA that drifts toward the cursor.
export default function MagneticButton({ as: Tag = 'a', className = '', children, ...rest }) {
  const ref = useRef();
  const reduced = useReducedMotion();
  const onMove = (e) => {
    if (reduced) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.3 });
  };
  const onLeave = () => { if (!reduced) gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' }); };
  return (
    <Tag ref={ref} className={className} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </Tag>
  );
}
