import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneBus } from '../../snow-globe/state/sceneBus'

const TIERS = [
  { radius: 0.46, height: 0.56, base: 0.16 },
  { radius: 0.35, height: 0.48, base: 0.45 },
  { radius: 0.26, height: 0.42, base: 0.72 },
  { radius: 0.17, height: 0.34, base: 1.0 },
]

const TIER_COLORS = ['#0d5b45', '#0f6a4f', '#117a5b', '#0e5f48']
const BULB_COLORS = ['#ffd166', '#ffd9a0', '#ff6b6b', '#4a90e2', '#a78bfa']

const bulbVertexShader = `
  attribute vec3 aColor;
  attribute vec3 aData;
  uniform float uTime;
  uniform float uScale;
  uniform float uEntrance;
  uniform float uLights;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float twinkle = 0.55 + 0.45 * sin(uTime * aData.y + aData.x);
    vColor = aColor;
    vAlpha = twinkle * uEntrance * uLights;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aData.z * uScale / max(0.05, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`

const bulbFragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float alpha = smoothstep(0.5, 0.06, length(offset)) * vAlpha;
    if (alpha <= 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`

function createBulbGeometry(count) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const data = new Float32Array(count * 3)
  const color = new THREE.Color()
  let seed = 31415

  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let i = 0; i < count; i += 1) {
    const tier = TIERS[Math.floor(random() * TIERS.length)]
    const t = random() * 0.9
    const y = tier.base + t * tier.height + 0.03
    const ring = tier.radius * (1 - t) + 0.03
    const angle = random() * Math.PI * 2

    positions[i * 3] = Math.cos(angle) * ring
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = Math.sin(angle) * ring

    color.set(BULB_COLORS[i % BULB_COLORS.length])
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b

    data[i * 3] = random() * Math.PI * 2
    data[i * 3 + 1] = 1.4 + random() * 2.6
    data[i * 3 + 2] = 0.03 + random() * 0.02
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('aData', new THREE.BufferAttribute(data, 3))
  return geometry
}

const bulbGeometry = createBulbGeometry(56)
const bulbMaterial = new THREE.ShaderMaterial({
  vertexShader: bulbVertexShader,
  fragmentShader: bulbFragmentShader,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: {
    uTime: { value: 0 },
    uScale: { value: 1200 },
    uEntrance: { value: 0 },
    uLights: { value: 1 },
  },
})

const tierMaterials = TIER_COLORS.map(
  (color) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.78,
      metalness: 0.04,
      emissive: '#0e7a5f',
      emissiveIntensity: 0.08,
    }),
)

export default function ChristmasTree({ position = [0, 0, 0], scale = 1 }) {
  useFrame((state, delta) => {
    const uniforms = bulbMaterial.uniforms
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uEntrance.value = sceneBus.entrance
    uniforms.uScale.value =
      state.gl.domElement.height /
      (2 * Math.tan(THREE.MathUtils.degToRad(state.camera.fov) / 2))

    const targetLights = sceneBus.lightsOn ? 1 : 0.08
    const targetEmissive = sceneBus.lightsOn ? 0.08 : 0.01
    const damp = 1 - Math.exp(-5 * delta)
    uniforms.uLights.value = THREE.MathUtils.lerp(uniforms.uLights.value, targetLights, damp)
    for (const material of tierMaterials) {
      material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, targetEmissive, damp)
    }
  })

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.065, 0.2, 12]} />
        <meshStandardMaterial color="#3d2b1f" roughness={0.85} />
      </mesh>

      {TIERS.map((tier, index) => (
        <mesh key={tier.base} position={[0, tier.base + tier.height / 2, 0]} castShadow material={tierMaterials[index]}>
          <coneGeometry args={[tier.radius, tier.height, 36, 1]} />
        </mesh>
      ))}

      <points geometry={bulbGeometry} material={bulbMaterial} frustumCulled={false} raycast={() => null} />
    </group>
  )
}
