import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { GLASS, TIMING } from '../scene/sceneConfig'
import { sceneBus } from '../state/sceneBus'

const rimVertexShader = `
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - worldPosition.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const rimFragmentShader = `
  uniform vec3 uColor;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 3.0);
    float alpha = fresnel * uIntensity;
    if (alpha <= 0.01) discard;
    gl_FragColor = vec4(uColor * (0.55 + fresnel), alpha);
  }
`

const rimMaterial = new THREE.ShaderMaterial({
  vertexShader: rimVertexShader,
  fragmentShader: rimFragmentShader,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: {
    uColor: { value: new THREE.Color(GLASS.rim.color) },
    uIntensity: { value: GLASS.rim.base },
  },
})

function RimGlow({ radius }) {
  useFrame((state) => {
    const entrance = sceneBus.entrance
    const pulse = Math.sin(state.clock.elapsedTime * TIMING.rimSpeed) * TIMING.rimAmount
    rimMaterial.uniforms.uIntensity.value =
      GLASS.rim.base + GLASS.rim.entrance * entrance + pulse * entrance
  })

  return (
    <mesh material={rimMaterial} raycast={() => null} frustumCulled={false}>
      <sphereGeometry args={[radius * GLASS.rim.scale, 64, 48]} />
    </mesh>
  )
}

export default function GlassSphere({ radius, samples = 6 }) {
  return (
    <group>
      <mesh raycast={() => null}>
        <sphereGeometry args={[radius, 64, 64]} />
        <MeshTransmissionMaterial
          {...GLASS.material}
          transmissionSampler
          samples={samples}
          depthWrite={false}
        />
      </mesh>
      <RimGlow radius={radius} />
    </group>
  )
}
