import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SKY, TIMING } from './sceneConfig'

const vertexShader = `
  varying vec3 vDir;

  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGlowEmerald;
  uniform vec3 uGlowBlue;
  uniform vec3 uGlowWarm;
  varying vec3 vDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec3 dir = normalize(vDir);
    float height = dir.y * 0.5 + 0.5;

    vec3 color = mix(uHorizon, uZenith, smoothstep(0.3, 0.98, height));

    float emerald = pow(max(dot(dir, vec3(-0.62, 0.3, -0.72)), 0.0), 5.0);
    float blue = pow(max(dot(dir, vec3(0.66, 0.2, -0.72)), 0.0), 6.0);
    float warm = pow(max(dot(dir, vec3(0.04, -0.12, -0.99)), 0.0), 7.0);

    float breathe = 0.85 + 0.15 * sin(uTime * 0.24);
    float horizonFade = smoothstep(0.0, 0.3, dir.y);
    color += uGlowEmerald * emerald * 0.6 * breathe * horizonFade;
    color += uGlowBlue * blue * 0.55 * (1.85 - breathe) * horizonFade;
    color += uGlowWarm * warm * 0.5 * horizonFade;

    color *= 1.0 - 0.32 * smoothstep(0.55, 1.0, height);

    color += (hash(dir.xy * 512.0) - 0.5) * 0.012;

    gl_FragColor = vec4(color, 1.0);
  }
`

const skyMaterial = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  side: THREE.BackSide,
  depthWrite: false,
  fog: false,
  uniforms: {
    uTime: { value: 0 },
    uZenith: { value: new THREE.Color(SKY.zenith) },
    uHorizon: { value: new THREE.Color(SKY.horizon) },
    uGlowEmerald: { value: new THREE.Color(SKY.glowEmerald) },
    uGlowBlue: { value: new THREE.Color(SKY.glowBlue) },
    uGlowWarm: { value: new THREE.Color(SKY.glowWarm) },
  },
})

export default function SkyDome({ reducedMotion = false }) {
  useFrame((state) => {
    skyMaterial.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime * TIMING.skySpeed
  })

  return (
    <mesh material={skyMaterial} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[SKY.radius, SKY.widthSegments, SKY.heightSegments]} />
    </mesh>
  )
}
