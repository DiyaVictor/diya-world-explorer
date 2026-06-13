import gsap from 'gsap';

// DOM particle burst at screen coordinates — used for collectibles, achievements
// and clicks. Lightweight; respects reduced-motion by no-op.
const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function burst(x, y, n = 12, color) {
  if (reduced) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    if (color) s.style.background = color;
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    document.body.appendChild(s);
    const a = Math.random() * Math.PI * 2;
    const d = 40 + Math.random() * 90;
    gsap.to(s, {
      x: Math.cos(a) * d,
      y: Math.sin(a) * d + 30, // slight gravity
      opacity: 0,
      scale: Math.random() * 1.5 + 0.3,
      duration: 0.7 + Math.random() * 0.5,
      ease: 'power2.out',
      onComplete: () => s.remove(),
    });
  }
}
