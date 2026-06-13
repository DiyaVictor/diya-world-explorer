import * as THREE from 'three';

// Backside fresnel glow used for the planet's atmosphere rim.
// Color is animatable via material.uniforms.uColor.
export function makeAtmosphereMaterial(colorHex = 0x4d7dff) {
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: 1.4 },
      uPower: { value: 3.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal;
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      void main() {
        float i = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), uPower);
        gl_FragColor = vec4(uColor, 1.0) * i * uIntensity;
      }
    `,
  });
}
