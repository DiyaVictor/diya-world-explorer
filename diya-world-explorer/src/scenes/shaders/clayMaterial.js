import * as THREE from 'three';

// Pixar-ish claymorphism: soft matte body with a faint waxy clearcoat and
// gentle sheen, so forms read as molded clay rather than plastic or metal.
export function makeClayMaterial(colorHex, opts = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorHex),
    roughness: opts.roughness ?? 0.62,
    metalness: 0.0,
    clearcoat: opts.clearcoat ?? 0.45,
    clearcoatRoughness: opts.clearcoatRoughness ?? 0.55,
    sheen: opts.sheen ?? 0.5,
    sheenColor: new THREE.Color(opts.sheenColor ?? 0xffffff),
    sheenRoughness: 0.8,
    flatShading: false,
    ...opts.extra,
  });
}

// Subtle fingerprint / thumb-press normal feel via a procedural bump is overkill
// for primitives; instead we slightly vary roughness per part in the component.
export const CLAY = {
  skin: '#d99a73',     // warm mid-brown, stylized from the reference photo
  skinShadow: '#b97a55',
  hair: '#3a1f24',     // deep maroon-brown long hair
  hairHi: '#5a2e34',
  outfit: '#9d1f3a',   // maroon top from the photo
  outfitHi: '#bd2f4d',
  base: '#1b2238',
};
