import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useGame } from '../state/GameContext.jsx';
import { DEST_MAP } from '../data/destinations.js';

// When the active destination changes, a small clay vehicle flies across the
// fixed scene as a seamless "we're travelling" beat. The vehicle type comes
// from the destination data (plane, train, ship, helicopter, jeep, portal).

export default function TransitionVehicles() {
  const { state } = useGame();
  const group = useRef();
  const lastDest = useRef('hero');
  const anim = useRef({ active: false, t: 0, type: 'plane' });

  // trigger when activeDest changes
  useEffect(() => {
    const dest = state.activeDest;
    if (dest !== lastDest.current && dest !== 'hero' && DEST_MAP[dest]) {
      anim.current = { active: true, t: 0, type: DEST_MAP[dest].vehicle };
      lastDest.current = dest;
    } else if (dest === 'hero') {
      lastDest.current = 'hero';
    }
  }, [state.activeDest]);

  const bodyMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e9edf7', roughness: 0.5, clearcoat: 0.5 }), []);
  const accentMat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d9b36a', roughness: 0.5 }), []);
  const portalMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#79dcec', transparent: true, opacity: 0.8 }), []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    if (!anim.current.active) { g.visible = false; return; }
    g.visible = true;
    anim.current.t += dt / 2.2; // ~2.2s flight
    const t = anim.current.t;
    if (t >= 1) { anim.current.active = false; g.visible = false; return; }

    // arc across the screen with a little parabolic lift
    const x = THREE.MathUtils.lerp(-9, 9, t);
    const y = Math.sin(t * Math.PI) * 1.6 + 0.5;
    g.position.set(x, y, 2.4);
    g.rotation.z = Math.sin(t * Math.PI) * -0.12;

    if (anim.current.type === 'helicopter') {
      const rotor = g.getObjectByName('rotor');
      if (rotor) rotor.rotation.y += dt * 30;
    }
    if (anim.current.type === 'portal') {
      g.rotation.y += dt * 4;
      g.position.set(THREE.MathUtils.lerp(-3, 3, t), 0.5, 2.4);
      const s = Math.sin(t * Math.PI) * 1.4 + 0.2;
      g.scale.set(s, s, s);
    } else {
      g.scale.setScalar(0.6);
    }
  });

  return (
    <group ref={group} visible={false}>
      <Vehicle type={anim.current.type} bodyMat={bodyMat} accentMat={accentMat} portalMat={portalMat} />
    </group>
  );
}

function Vehicle({ type, bodyMat, accentMat, portalMat }) {
  switch (type) {
    case 'train':
      return (
        <group>
          <RoundedBox args={[1.8, 0.6, 0.6]} radius={0.18} material={bodyMat} />
          <RoundedBox args={[0.5, 0.4, 0.62]} radius={0.1} position={[0.8, 0.1, 0]} material={accentMat} />
          <mesh position={[-0.5, -0.4, 0.34]} rotation={[Math.PI / 2, 0, 0]} material={accentMat}><cylinderGeometry args={[0.16, 0.16, 0.1, 16]} /></mesh>
        </group>
      );
    case 'ship':
      return (
        <group>
          <mesh material={bodyMat}><boxGeometry args={[2, 0.5, 0.7]} /></mesh>
          <RoundedBox args={[0.7, 0.5, 0.5]} radius={0.1} position={[0.2, 0.45, 0]} material={accentMat} />
          <mesh position={[0.6, 0.9, 0]} material={accentMat}><cylinderGeometry args={[0.04, 0.04, 0.8, 8]} /></mesh>
        </group>
      );
    case 'helicopter':
      return (
        <group>
          <mesh material={bodyMat}><capsuleGeometry args={[0.35, 0.9, 8, 16]} /></mesh>
          <mesh position={[-0.9, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={bodyMat}><cylinderGeometry args={[0.06, 0.06, 1, 8]} /></mesh>
          <group name="rotor" position={[0, 0.45, 0]}>
            <mesh material={accentMat}><boxGeometry args={[2.4, 0.04, 0.12]} /></mesh>
            <mesh material={accentMat}><boxGeometry args={[0.12, 0.04, 2.4]} /></mesh>
          </group>
        </group>
      );
    case 'jeep':
      return (
        <group>
          <RoundedBox args={[1.6, 0.5, 0.8]} radius={0.12} material={accentMat} />
          <RoundedBox args={[0.8, 0.4, 0.78]} radius={0.1} position={[-0.2, 0.4, 0]} material={bodyMat} />
          {[[-0.5, 0.45], [0.5, 0.45], [-0.5, -0.45], [0.5, -0.45]].map(([x, z], i) => (
            <mesh key={i} position={[x, -0.35, z]} rotation={[Math.PI / 2, 0, 0]} material={bodyMat}><cylinderGeometry args={[0.2, 0.2, 0.12, 16]} /></mesh>
          ))}
        </group>
      );
    case 'portal':
      return (
        <group>
          <mesh material={portalMat}><torusGeometry args={[1, 0.18, 16, 48]} /></mesh>
          <mesh><circleGeometry args={[0.92, 48]} /><meshBasicMaterial color={'#0a2a33'} transparent opacity={0.6} /></mesh>
        </group>
      );
    default: // plane
      return (
        <group>
          <mesh rotation={[0, 0, Math.PI / 2]} material={bodyMat}><capsuleGeometry args={[0.28, 1.4, 8, 16]} /></mesh>
          <mesh position={[0, 0, 0]} material={accentMat}><boxGeometry args={[0.5, 0.06, 2.2]} /></mesh>
          <mesh position={[-0.8, 0.2, 0]} material={accentMat}><boxGeometry args={[0.4, 0.5, 0.06]} /></mesh>
        </group>
      );
  }
}
