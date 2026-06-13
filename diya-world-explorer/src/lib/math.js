import * as THREE from 'three';

// Convert latitude/longitude to a point on a sphere of the given radius.
export function latLngToVec3(lat, lng, radius = 1) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Y-rotation that brings a given longitude to face the camera (+Z).
export function rotationForLng(lng) {
  return -((lng + 180) * (Math.PI / 180)) + Math.PI * 1.5;
}

// Quadratic great-circle-ish arc between two lat/lng points, lifted off the surface.
export function arcBetween(a, b, radius = 1, lift = 1.35, segments = 48) {
  const va = latLngToVec3(a.lat, a.lng, radius);
  const vb = latLngToVec3(b.lat, b.lng, radius);
  const mid = va.clone().add(vb).multiplyScalar(0.5).normalize().multiplyScalar(radius * lift);
  const curve = new THREE.QuadraticBezierCurve3(va, mid, vb);
  return { curve, points: curve.getPoints(segments) };
}

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

// Shortest angular difference, wrapped to [-PI, PI].
export function shortestAngle(target, current) {
  return ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
}
