import { useEffect, useRef, useState } from 'react';

// Animated proficiency bar that fills when in view.
export default function SkillBar({ name, level }) {
  const ref = useRef();
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { setW(level); obs.unobserve(el); } });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [level]);
  return (
    <div className="skill-row" ref={ref}>
      <span className="name">{name}</span>
      <span className="bar"><i style={{ width: `${w}%` }} /></span>
    </div>
  );
}
