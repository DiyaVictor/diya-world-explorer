import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { makeClayMaterial, CLAY } from './shaders/clayMaterial.js';
import { useGame } from '../state/GameContext.jsx';

// A stylized clay explorer — long dark wavy hair, warm skin, maroon top —
// inspired by the reference photo without reproducing a likeness.
// Mood drives the animation: idle (breathe), walking (stride), discover
// (hand-to-brow lean), celebrate (jump + arms up + spin).

function useClay(color, opts) {
  return useMemo(() => makeClayMaterial(color, opts), [color, JSON.stringify(opts || {})]);
}

export default function ClayCharacter({ scale = 1 }) {
  const { state } = useGame();
  const mood = state.characterMood;
  const accent = state.activeDest;

  const root = useRef();
  const torso = useRef();
  const head = useRef();
  const armL = useRef();
  const armR = useRef();
  const legL = useRef();
  const legR = useRef();
  const hairRef = useRef();

  const skin = useClay(CLAY.skin, { roughness: 0.7 });
  const skinShadow = useClay(CLAY.skinShadow, { roughness: 0.75 });
  const hair = useClay(CLAY.hair, { roughness: 0.5, clearcoat: 0.6 });
  const hairHi = useClay(CLAY.hairHi, { roughness: 0.5, clearcoat: 0.6 });
  const outfit = useClay(CLAY.outfit, { roughness: 0.55 });
  const outfitHi = useClay(CLAY.outfitHi, { roughness: 0.55 });
  const eyeMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#241015' }), []);
  const blush = useClay('#c8607a', { roughness: 0.8 });

  // animation phase accumulator
  const t = useRef(0);
  const celebrate = useRef(0);

  useFrame((_, dt) => {
    t.current += dt;
    const time = t.current;
    if (!root.current) return;

    // base idle breathe + float
    const breathe = Math.sin(time * 1.6) * 0.03;
    head.current && (head.current.position.y = 0.92 + breathe);
    torso.current && (torso.current.scale.set(1, 1 + breathe * 0.4, 1));

    // gentle ambient sway
    root.current.rotation.z = Math.sin(time * 0.8) * 0.02;

    if (mood === 'walking') {
      const swing = Math.sin(time * 6) * 0.5;
      legL.current && (legL.current.rotation.x = swing);
      legR.current && (legR.current.rotation.x = -swing);
      armL.current && (armL.current.rotation.x = -swing * 0.8);
      armR.current && (armR.current.rotation.x = swing * 0.8);
      root.current.position.y = Math.abs(Math.sin(time * 6)) * 0.05;
    } else if (mood === 'discover') {
      // lean forward, right hand up to the brow, head scanning
      torso.current && (torso.current.rotation.x = THREE.MathUtils.lerp(torso.current.rotation.x, 0.25, dt * 6));
      armR.current && (armR.current.rotation.x = THREE.MathUtils.lerp(armR.current.rotation.x, -2.2, dt * 6));
      armR.current && (armR.current.rotation.z = THREE.MathUtils.lerp(armR.current.rotation.z, 0.5, dt * 6));
      head.current && (head.current.rotation.y = Math.sin(time * 1.5) * 0.3);
      armL.current && (armL.current.rotation.x = THREE.MathUtils.lerp(armL.current.rotation.x, 0, dt * 6));
      legL.current && (legL.current.rotation.x = THREE.MathUtils.lerp(legL.current.rotation.x, 0, dt * 6));
      legR.current && (legR.current.rotation.x = THREE.MathUtils.lerp(legR.current.rotation.x, 0, dt * 6));
    } else if (mood === 'celebrate') {
      celebrate.current += dt;
      const hop = Math.abs(Math.sin(time * 7)) * 0.22;
      root.current.position.y = hop;
      root.current.rotation.y += dt * 3.2;
      armL.current && (armL.current.rotation.x = -2.6 + Math.sin(time * 10) * 0.2);
      armR.current && (armR.current.rotation.x = -2.6 - Math.sin(time * 10) * 0.2);
      torso.current && (torso.current.rotation.x = 0);
    } else {
      // idle — ease everything back to rest
      const ease = dt * 5;
      [armL, armR, legL, legR].forEach((r) => {
        if (r.current) { r.current.rotation.x = THREE.MathUtils.lerp(r.current.rotation.x, 0, ease); r.current.rotation.z = THREE.MathUtils.lerp(r.current.rotation.z, 0, ease); }
      });
      torso.current && (torso.current.rotation.x = THREE.MathUtils.lerp(torso.current.rotation.x, 0, ease));
      head.current && (head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, Math.sin(time * 0.6) * 0.12, ease));
      root.current.position.y = THREE.MathUtils.lerp(root.current.position.y, 0, ease);
    }

    // hair secondary motion (jiggle follows head)
    if (hairRef.current) hairRef.current.rotation.z = Math.sin(time * 1.4) * 0.05;
  });

  return (
    <group ref={root} scale={scale} position={[0, -0.2, 0]}>
      {/* legs */}
      <group ref={legL} position={[-0.18, 0.05, 0]}>
        <RoundedBox args={[0.2, 0.5, 0.22]} radius={0.09} smoothness={4} position={[0, -0.25, 0]} material={outfit} />
        <mesh position={[0, -0.52, 0.04]} material={skin}><sphereGeometry args={[0.12, 16, 16]} /></mesh>
      </group>
      <group ref={legR} position={[0.18, 0.05, 0]}>
        <RoundedBox args={[0.2, 0.5, 0.22]} radius={0.09} smoothness={4} position={[0, -0.25, 0]} material={outfit} />
        <mesh position={[0, -0.52, 0.04]} material={skin}><sphereGeometry args={[0.12, 16, 16]} /></mesh>
      </group>

      {/* torso (maroon top) */}
      <group ref={torso} position={[0, 0.35, 0]}>
        <RoundedBox args={[0.56, 0.66, 0.4]} radius={0.18} smoothness={5} material={outfit} />
        <RoundedBox args={[0.5, 0.2, 0.42]} radius={0.1} smoothness={4} position={[0, 0.28, 0]} material={outfitHi} />

        {/* arms */}
        <group ref={armL} position={[-0.34, 0.18, 0]}>
          <RoundedBox args={[0.16, 0.46, 0.16]} radius={0.07} smoothness={4} position={[0, -0.22, 0]} material={skin} />
          <mesh position={[0, -0.46, 0]} material={skinShadow}><sphereGeometry args={[0.1, 16, 16]} /></mesh>
        </group>
        <group ref={armR} position={[0.34, 0.18, 0]}>
          <RoundedBox args={[0.16, 0.46, 0.16]} radius={0.07} smoothness={4} position={[0, -0.22, 0]} material={skin} />
          <mesh position={[0, -0.46, 0]} material={skinShadow}><sphereGeometry args={[0.1, 16, 16]} /></mesh>
        </group>

        {/* head */}
        <group ref={head} position={[0, 0.92, 0]}>
          <mesh material={skin}><sphereGeometry args={[0.34, 32, 32]} /></mesh>
          {/* cheeks */}
          <mesh position={[-0.2, -0.05, 0.26]} material={blush}><sphereGeometry args={[0.06, 12, 12]} /></mesh>
          <mesh position={[0.2, -0.05, 0.26]} material={blush}><sphereGeometry args={[0.06, 12, 12]} /></mesh>
          {/* eyes */}
          <mesh position={[-0.12, 0.04, 0.3]} material={eyeMat}><sphereGeometry args={[0.045, 12, 12]} /></mesh>
          <mesh position={[0.12, 0.04, 0.3]} material={eyeMat}><sphereGeometry args={[0.045, 12, 12]} /></mesh>
          {/* nose */}
          <mesh position={[0, -0.03, 0.33]} material={skinShadow}><sphereGeometry args={[0.035, 12, 12]} /></mesh>

          {/* hair: crown + long side locks (the signature look) */}
          <group ref={hairRef}>
            <mesh position={[0, 0.12, -0.03]} scale={[1.12, 1.05, 1.12]} material={hair}><sphereGeometry args={[0.34, 32, 32]} /></mesh>
            <RoundedBox args={[0.18, 0.7, 0.18]} radius={0.09} smoothness={4} position={[-0.3, -0.34, 0.02]} material={hairHi} />
            <RoundedBox args={[0.18, 0.78, 0.18]} radius={0.09} smoothness={4} position={[0.3, -0.38, 0.0]} material={hair} />
            <RoundedBox args={[0.16, 0.5, 0.16]} radius={0.08} smoothness={4} position={[-0.26, -0.5, -0.12]} material={hair} />
            <RoundedBox args={[0.16, 0.56, 0.16]} radius={0.08} smoothness={4} position={[0.26, -0.52, -0.12]} material={hairHi} />
          </group>
        </group>
      </group>

      {/* destination prop, swapped by accent */}
      <CharacterProp dest={accent} mood={mood} skin={skin} />
    </group>
  );
}

// Small held/worn props per destination for extra storytelling.
function CharacterProp({ dest }) {
  const propMat = useMemo(() => makeClayMaterial('#2a2f45', { roughness: 0.5 }), []);
  const accentMat = useMemo(() => makeClayMaterial('#ffd089', { roughness: 0.5 }), []);
  switch (dest) {
    case 'newyork': // umbrella (rain)
      return (
        <group position={[0.5, 0.7, 0]} rotation={[0, 0, -0.3]}>
          <mesh position={[0, 0.35, 0]} material={accentMat}><coneGeometry args={[0.4, 0.22, 24]} /></mesh>
          <mesh position={[0, 0.05, 0]} material={propMat}><cylinderGeometry args={[0.02, 0.02, 0.7, 8]} /></mesh>
        </group>
      );
    case 'safari': // explorer hat
      return (
        <group position={[0, 1.5, 0]}>
          <mesh material={accentMat}><cylinderGeometry args={[0.42, 0.42, 0.06, 24]} /></mesh>
          <mesh position={[0, 0.1, 0]} material={accentMat}><cylinderGeometry args={[0.26, 0.26, 0.2, 24]} /></mesh>
        </group>
      );
    case 'iceland': // scarf
      return (
        <mesh position={[0, 0.95, 0.12]} material={accentMat}><torusGeometry args={[0.26, 0.07, 12, 24]} /></mesh>
      );
    case 'tokyo': // tiny lantern in hand
      return (
        <mesh position={[0.5, 0.35, 0.1]} material={accentMat}><sphereGeometry args={[0.1, 16, 16]} /></mesh>
      );
    default:
      return null;
  }
}
