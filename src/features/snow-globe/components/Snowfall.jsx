import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneBus } from '../state/sceneBus'

const vertexShader = `
  attribute vec3 aData;

  uniform float uTime;
  uniform float uShake;
  uniform float uScale;
  uniform float uTop;
  uniform float uRange;
  uniform float uMaxRadius;
  uniform float uSway;

  varying float vAlpha;

  void main() {
    vec3 p = position;

    float speed = aData.x * (1.0 + uShake * 3.4);
    p.y = uTop - mod((uTop - p.y) + uTime * speed, uRange);

    float sway = sin(uTime * (0.7 + aData.y) + aData.y * 9.0) * (uSway + uShake * 0.32);
    float drift = cos(uTime * 0.55 + aData.y * 6.0) * (uSway * 0.8 + uShake * 0.26);
    p.x += sway;
    p.z += drift;

    #ifdef SPHERICAL_BOUNDS
      float radius = length(p);
      float maxR = sqrt(max(0.0, uMaxRadius * uMaxRadius - p.y * p.y));
      if (radius > maxR) p *= maxR / max(radius, 0.0001);
    #endif

    vAlpha = smoothstep(uTop, uTop - 0.6, p.y);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float size = aData.z * (1.0 + uShake * 0.35);
    gl_PointSize = min(size * uScale / max(0.05, -mv.z), 28.0);
    gl_Position = projectionMatrix * mv;
  }
`

const fragmentShader = `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float alpha = smoothstep(0.5, 0.12, length(offset));
    if (alpha <= 0.01 || vAlpha <= 0.01) discard;
    gl_FragColor = vec4(uColor, alpha * vAlpha * uOpacity);
  }
`

function createRandom(seedStart) {
  let seed = seedStart
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

export default function Snowfall({ variant = 'inner', count = 700, active = true, reducedMotion = false }) {
  const { camera, gl } = useThree()
  const inner = variant === 'inner'

  const geometry = useMemo(() => {
    const random = createRandom(inner ? 14159 : 27182)
    const positions = new Float32Array(count * 3)
    const data = new Float32Array(count * 3)

    for (let i = 0; i < count; i += 1) {
      if (inner) {
        const radius = 0.94 * Math.cbrt(random())
        const theta = random() * Math.PI * 2
        const phi = Math.acos(2 * random() - 1)
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
        positions[i * 3 + 1] = radius * Math.cos(phi)
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
        data[i * 3] = 0.12 + random() * 0.28
        data[i * 3 + 1] = random() * Math.PI * 2
        data[i * 3 + 2] = 0.012 + random() * 0.022
      } else {
        positions[i * 3] = (random() * 2 - 1) * 10
        positions[i * 3 + 1] = -2 + random() * 10
        positions[i * 3 + 2] = -6 + random() * 12
        data[i * 3] = 0.25 + random() * 0.45
        data[i * 3 + 1] = random() * Math.PI * 2
        data[i * 3 + 2] = 0.03 + random() * 0.06
      }
    }

    const buffer = new THREE.BufferGeometry()
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    buffer.setAttribute('aData', new THREE.BufferAttribute(data, 3))
    return buffer
  }, [count, inner])

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      defines: inner ? { SPHERICAL_BOUNDS: '' } : undefined,
      uniforms: {
        uTime: { value: 0 },
        uShake: { value: 0 },
        uScale: { value: 1200 },
        uTop: { value: inner ? 0.92 : 8 },
        uRange: { value: inner ? 1.5 : 10 },
        uMaxRadius: { value: inner ? 0.96 : 1000 },
        uSway: { value: inner ? 0.04 : 0.12 },
        uColor: { value: new THREE.Color(inner ? '#e8f1ff' : '#eef4ff') },
        uOpacity: { value: inner ? 0.78 : 0.62 },
      },
    })
  }, [inner])

  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    // eslint-disable-next-line react-hooks/immutability
    material.uniforms.uTime.value = reducedMotion ? time * 0.18 : time
    material.uniforms.uShake.value = inner ? sceneBus.shake : 0
    material.uniforms.uScale.value =
      gl.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2))
  })

  return <points geometry={geometry} material={material} visible={active} frustumCulled={false} />
}
