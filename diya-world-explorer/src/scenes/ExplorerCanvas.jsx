import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Float, AdaptiveDpr, Preload } from '@react-three/drei';
import * as THREE from 'three';
import Globe from './Globe.jsx';
import ClayCharacter from './ClayCharacter.jsx';
import Weather from './Weather.jsx';
import TransitionVehicles from './TransitionVehicles.jsx';
import { useGame } from '../state/GameContext.jsx';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { DEST_MAP, HERO_ACCENT } from '../data/destinations.js';

// Eases a group between a "hero" pose and a "travel" pose based on scroll.
function FrameDriver({ getProgress, target, reduced, kind }) {
  useFrame((_, dt) => {
    const p = getProgress();
    const g = target.current;
    if (!g) return;
    const k = reduced ? 1 : Math.min(1, dt * 4);
    if (kind === 'globe') {
      // hero: center, big. travel: top-right, smaller (world tracker).
      const tx = THREE.MathUtils.lerp(0, 3.0, p);
      const ty = THREE.MathUtils.lerp(0.2, 2.4, p);
      const ts = THREE.MathUtils.lerp(1, 0.42, p);
      g.position.x = THREE.MathUtils.lerp(g.position.x, tx, k);
      g.position.y = THREE.MathUtils.lerp(g.position.y, ty, k);
      g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x || 1, ts, k));
    } else if (kind === 'char') {
      // mascot rides bottom-left in travel, tucked under the fold in the hero
      const tx = THREE.MathUtils.lerp(0, -3.4, Math.min(1, p * 1.3));
      const ty = THREE.MathUtils.lerp(-3.4, -1.7, Math.min(1, p * 1.4));
      g.position.x = THREE.MathUtils.lerp(g.position.x, tx, k);
      g.position.y = THREE.MathUtils.lerp(g.position.y, ty, k);
    }
  });
  return null;
}

function Rig({ getProgress, focusColor }) {
  const reduced = useReducedMotion();
  const globeGroup = useRef();
  const charGroup = useRef();

  return (
    <>
      <group ref={globeGroup}>
        <FrameDriver getProgress={getProgress} target={globeGroup} reduced={reduced} kind="globe" />
        <Globe
          getProgress={getProgress}
          focusColor={focusColor}
          onFlyTo={(id) => window.dispatchEvent(new CustomEvent('explorer:flyto', { detail: { id } }))}
        />
      </group>

      <group ref={charGroup} position={[0, -3.2, 1.5]}>
        <FrameDriver getProgress={getProgress} target={charGroup} reduced={reduced} kind="char" />
        {reduced ? (
          <ClayCharacter scale={0.9} />
        ) : (
          <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
            <ClayCharacter scale={0.9} />
          </Float>
        )}
        <ContactShadows position={[0, -1.1, 0]} opacity={0.4} scale={4} blur={2.4} far={3} color="#000010" />
      </group>
    </>
  );
}

export default function ExplorerCanvas({ getProgress, weatherRef }) {
  const focusColor = useRef(new THREE.Color(HERO_ACCENT));
  const { state } = useGame();

  useEffect(() => {
    const d = DEST_MAP[state.activeDest];
    focusColor.current.set(d ? d.accent : HERO_ACCENT);
  }, [state.activeDest]);

  return (
    <div className="explorer-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.3, 7], fov: 50 }}
        onCreated={({ scene }) => { scene.fog = new THREE.FogExp2('#070a12', 0.045); }}
      >
        <Suspense fallback={null}>
          <hemisphereLight args={['#9fb4ff', '#1a1226', 0.5]} />
          <Environment preset="night" />
          <Rig getProgress={getProgress} focusColor={focusColor} />
          <Weather ref={weatherRef} />
          <TransitionVehicles />
          <AdaptiveDpr pixelated />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
