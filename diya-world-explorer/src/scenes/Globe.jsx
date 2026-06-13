import { useRef, useMemo, useCallback, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DESTINATIONS } from '../data/destinations.js';
import { latLngToVec3, arcBetween, rotationForLng, shortestAngle, clamp } from '../lib/math.js';
import { makeAtmosphereMaterial } from './shaders/atmosphere.js';
import { useGame } from '../state/GameContext.jsx';

const R = 2.1;

// Rough land cluster seeds so the dotted "continents" read as a real planet.
const LAND_CLUSTERS = [
  [35, 105], [48, 10], [40, -95], [-10, -55], [5, 20], [-25, 135], [64, -19], [55, 60], [-30, 25], [20, 78],
];

export default function Globe({ getProgress, onFlyTo, focusColor }) {
  const game = useGame();
  const { camera, size } = useThree();
  const group = useRef();      // spins
  const atmoRef = useRef();
  const keyLight = useRef();
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const pointer = useRef(new THREE.Vector2(2, 2)); // offscreen by default
  const drag = useRef({ active: false, lx: 0, ly: 0, vx: 0, vy: 0, moved: 0 });
  const targetRotY = useRef(null);

  // --- geometry: ocean dots ---
  const oceanGeo = useMemo(() => new THREE.SphereGeometry(R, 48, 32), []);
  const gratGeo = useMemo(() => new THREE.WireframeGeometry(new THREE.SphereGeometry(R, 18, 12)), []);

  // --- geometry: land points ---
  const landGeo = useMemo(() => {
    const n = 1300;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const c = LAND_CLUSTERS[i % LAND_CLUSTERS.length];
      const lat = c[0] + (Math.random() - 0.5) * 36;
      const lng = c[1] + (Math.random() - 0.5) * 56;
      const v = latLngToVec3(lat, lng, R + 0.005);
      pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  // --- atmosphere material ---
  const atmoMat = useMemo(() => makeAtmosphereMaterial(0x4d7dff), []);

  // --- pins + halos + arcs + planes ---
  const pins = useMemo(() => DESTINATIONS.map((d) => ({
    d, v: latLngToVec3(d.lat, d.lng, R + 0.03), color: new THREE.Color(d.color),
  })), []);

  const arcs = useMemo(() => {
    const out = [];
    for (let i = 0; i < DESTINATIONS.length - 1; i++) {
      const { curve, points } = arcBetween(DESTINATIONS[i], DESTINATIONS[i + 1], R, 1.35, 48);
      const geom = new THREE.BufferGeometry().setFromPoints(points);
      out.push({ curve, geom, off: i / DESTINATIONS.length });
    }
    return out;
  }, []);

  const haloRefs = useRef([]);
  const planeRefs = useRef([]);
  const pinMeshes = useRef([]);

  // --- interaction ---
  const onPointerDown = useCallback((e) => {
    drag.current.active = true; drag.current.moved = 0;
    drag.current.lx = e.clientX; drag.current.ly = e.clientY;
    targetRotY.current = null;
  }, []);
  const onPointerUp = useCallback(() => { drag.current.active = false; }, []);
  const onPointerMove = useCallback((e) => {
    const rect = e.target.getBoundingClientRect?.() || { left: 0, top: 0, width: size.width, height: size.height };
    pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    if (drag.current.active && group.current) {
      const dx = e.clientX - drag.current.lx, dy = e.clientY - drag.current.ly;
      drag.current.vx = dx * 0.005; drag.current.vy = dy * 0.003;
      drag.current.moved += Math.abs(dx) + Math.abs(dy);
      group.current.rotation.y += drag.current.vx;
      group.current.rotation.x = clamp(group.current.rotation.x + drag.current.vy, -0.9, 0.9);
      drag.current.lx = e.clientX; drag.current.ly = e.clientY;
    }
  }, [size]);
  const onClick = useCallback(() => {
    if (drag.current.moved > 6) return;
    raycaster.setFromCamera(pointer.current, camera);
    const hits = raycaster.intersectObjects(pinMeshes.current.filter(Boolean));
    if (hits.length) {
      const id = hits[0].object.userData.id;
      onFlyTo?.(id);
    }
  }, [camera, raycaster, onFlyTo]);

  // expose a way for the itinerary to request a spin (via window event)
  useEffect(() => {
    const handler = (e) => { targetRotY.current = rotationForLng(e.detail.lng); };
    window.addEventListener('globe:focus', handler);
    return () => window.removeEventListener('globe:focus', handler);
  }, []);

  useFrame((stThree, dt) => {
    const time = stThree.clock.elapsedTime;
    const g = group.current;
    if (!g) return;

    if (!drag.current.active) {
      if (targetRotY.current !== null) {
        g.rotation.y += shortestAngle(targetRotY.current, g.rotation.y) * 0.06;
      } else {
        g.rotation.y += 0.0012 + drag.current.vx;
        drag.current.vx *= 0.95;
        g.rotation.x += drag.current.vy; drag.current.vy *= 0.9;
        g.rotation.x = clamp(g.rotation.x, -0.9, 0.9);
      }
    }

    // halo pulse + plane travel
    haloRefs.current.forEach((h, i) => {
      if (h) { const s = 1 + 0.25 * Math.sin(time * 3 + i); h.scale.set(s, s, s); }
    });
    planeRefs.current.forEach((p, i) => {
      if (p && arcs[i]) {
        const u = (time * 0.06 + arcs[i].off) % 1;
        p.position.copy(arcs[i].curve.getPoint(u));
      }
    });

    // dynamic key light + atmosphere follow the active destination color
    if (focusColor?.current) {
      keyLight.current?.color.lerp(focusColor.current, dt * 2);
      atmoMat.uniforms.uColor.value.lerp(focusColor.current, dt * 2);
    }

    // hover tooltip via DOM event (cheap, avoids re-render)
    raycaster.setFromCamera(pointer.current, camera);
    const hits = raycaster.intersectObjects(pinMeshes.current.filter(Boolean));
    if (hits.length) {
      const id = hits[0].object.userData.id;
      const world = hits[0].object.getWorldPosition(new THREE.Vector3()).project(camera);
      window.dispatchEvent(new CustomEvent('globe:hover', {
        detail: { id, x: (world.x * 0.5 + 0.5) * size.width, y: (-world.y * 0.5 + 0.5) * size.height },
      }));
    } else {
      window.dispatchEvent(new CustomEvent('globe:hover', { detail: null }));
    }
  });

  return (
    <group
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerMove={onPointerMove}
      onClick={onClick}
    >
      <pointLight ref={keyLight} position={[6, 4, 6]} intensity={1.3} distance={30} color={'#d9b36a'} />
      <ambientLight intensity={0.85} color={'#223355'} />

      {/* atmosphere rim */}
      <mesh ref={atmoRef} scale={1.18} material={atmoMat}>
        <sphereGeometry args={[R, 48, 32]} />
      </mesh>

      <group ref={group}>
        {/* ocean dot field */}
        <points geometry={oceanGeo}>
          <pointsMaterial color={'#2e4a7a'} size={0.022} transparent opacity={0.85} sizeAttenuation />
        </points>
        {/* graticule */}
        <lineSegments geometry={gratGeo}>
          <lineBasicMaterial color={'#33508a'} transparent opacity={0.16} />
        </lineSegments>
        {/* landmasses */}
        <points geometry={landGeo}>
          <pointsMaterial color={'#6f9fe8'} size={0.03} transparent opacity={0.9} sizeAttenuation />
        </points>

        {/* destination pins + halos */}
        {pins.map((p, i) => (
          <group key={p.d.id}>
            <mesh
              ref={(el) => (pinMeshes.current[i] = el)}
              position={p.v}
              userData={{ id: p.d.id }}
            >
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshBasicMaterial color={p.color} />
            </mesh>
            <mesh
              ref={(el) => (haloRefs.current[i] = el)}
              position={p.v}
              onUpdate={(self) => self.lookAt(p.v.clone().multiplyScalar(2))}
            >
              <ringGeometry args={[0.09, 0.13, 24]} />
              <meshBasicMaterial color={p.color} transparent opacity={0.7} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}

        {/* route arcs + travelling planes */}
        {arcs.map((a, i) => (
          <group key={i}>
            <line geometry={a.geom}>
              <lineBasicMaterial color={'#d9b36a'} transparent opacity={0.45} />
            </line>
            <mesh ref={(el) => (planeRefs.current[i] = el)}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color={'#ffffff'} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
