import { useRef, useMemo, useImperativeHandle, forwardRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// A single Points cloud whose behaviour switches by climate. Driven imperatively
// so destination changes don't trigger React re-renders.
const COUNT = 240;

const PALETTE = {
  sakura: '#ffb3c4',
  rain: '#9cc3ff',
  bokeh: '#ffd9a0',
  fireflies: '#9dffd2',
  dust: '#ffce9c',
  snow: '#eafcff',
};

const Weather = forwardRef(function Weather(_, ref) {
  const points = useRef();
  const mode = useRef(null);
  const data = useRef([]);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
    g.setAttribute('alpha', new THREE.BufferAttribute(new Float32Array(COUNT), 1));
    return g;
  }, []);
  const mat = useMemo(() => new THREE.PointsMaterial({
    size: 0.16, transparent: true, depthWrite: false, sizeAttenuation: true,
    color: new THREE.Color('#ffffff'), opacity: 0.9, blending: THREE.AdditiveBlending,
  }), []);

  // bounds of the visible field (in world units of the fixed canvas)
  const W = 14, H = 9, D = 4;

  function makeParticle(reset) {
    const m = mode.current;
    const r = Math.random;
    const x = (r() - 0.5) * W;
    const y = reset ? H / 2 + 1 : (r() - 0.5) * H;
    const z = (r() - 0.5) * D;
    switch (m) {
      case 'sakura': return { x, y, z, vx: 0.3 + r() * 0.5, vy: -(0.4 + r() * 0.6), s: 1, sp: r() * 7, a: 0.5 + r() * 0.4 };
      case 'rain': return { x, y, z, vx: 0.4, vy: -(7 + r() * 5), s: 0.6, sp: 0, a: 0.3 };
      case 'bokeh': return { x, y, z, vx: (r() - 0.5) * 0.2, vy: 0.1 + r() * 0.25, s: 1.6 + r() * 1.5, sp: r() * 7, a: 0.1 + r() * 0.25 };
      case 'fireflies': return { x, y, z, vx: (r() - 0.5) * 0.5, vy: (r() - 0.5) * 0.5, s: 0.8, sp: r() * 7, a: r() };
      case 'dust': return { x, y: -H / 2 - 1, z, vx: 0.4 + r() * 0.8, vy: 0.3 + r() * 0.5, s: 0.7, sp: 0, a: 0.1 + r() * 0.25 };
      case 'snow': return { x, y, z, vx: (r() - 0.5) * 0.6, vy: -(0.6 + r() * 1.0), s: 1, sp: r() * 7, a: 0.4 + r() * 0.5 };
      default: return { x, y, z, vx: 0, vy: 0, s: 0, sp: 0, a: 0 };
    }
  }

  useImperativeHandle(ref, () => ({
    set(m) {
      if (mode.current === m) return;
      mode.current = m;
      if (!m) { data.current = []; return; }
      mat.color.set(PALETTE[m] || '#ffffff');
      mat.blending = (m === 'rain' || m === 'snow' || m === 'sakura') ? THREE.NormalBlending : THREE.AdditiveBlending;
      data.current = Array.from({ length: COUNT }, () => makeParticle(false));
    },
  }), [mat]);

  useFrame((stThree, dt) => {
    if (!points.current || !mode.current || data.current.length === 0) { if (points.current) points.current.visible = false; return; }
    points.current.visible = true;
    const time = stThree.clock.elapsedTime;
    const pos = geo.attributes.position.array;
    const alpha = geo.attributes.alpha.array;
    const m = mode.current;
    const arr = data.current;
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      const drift = (m === 'sakura' || m === 'snow') ? Math.sin(time * 1.4 + p.sp) * 0.6 : 0;
      p.x += (p.vx + drift) * dt;
      p.y += p.vy * dt;
      const tw = (m === 'bokeh' || m === 'fireflies') ? 0.4 + 0.6 * Math.abs(Math.sin(time * 1.2 + p.sp)) : 1;
      // recycle off-field particles
      if (p.y < -H / 2 - 1 || p.x > W / 2 + 1 || p.y > H / 2 + 1) Object.assign(p, makeParticle(true));
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      alpha[i] = p.a * tw;
    }
    geo.attributes.position.needsUpdate = true;
    // fade material with average alpha for a soft overall feel
    mat.opacity = m === 'rain' ? 0.5 : 0.85;
  });

  return (
    <points ref={points} geometry={geo} material={mat} position={[0, 0, 1]} frustumCulled={false} />
  );
});

export default Weather;
