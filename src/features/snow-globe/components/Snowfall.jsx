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

    float maxR = sqrt(max(0.0, uMaxRadius * uMaxRadius - p.y * p.y));
    float radius = length(p);
    if (radius > maxR) p *= maxR / max(radius, 0.0001);

    vAlpha = smoothstep(uTop, uTop - 0.45, p.y);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float size = aData.z * (1.0 + uShake * 0.35);
    gl_PointSize = min(size * uScale / max(0.05, -mv.z), 26.0);
    gl_Position = projectionMatrix * mv;
  }
`;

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
`;

function createSnowGeometry(count) {
  const positions = new Float32Array(count * 3)
  const data = new Float32Array(count * 3)
  let seed = 27182

  const random = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let i = 0; i < count; i += 1) {
    const radius = 0.94 * Math.cbrt(random())
    const theta = random() * Math.PI * 2
    const phi = Math.acos(2 * random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.cos(phi)
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    data[i * 3] = 0.12 + random() * 0.28
    data[i * 3 + 1] = random() * Math.PI * 2
    data[i * 3 + 2] = 0.012 + random() * 0.022
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aData', new THREE.BufferAttribute(data, 3))
  return geometry
}

const snowGeometry = createSnowGeometry(700)
const snowMaterial = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  transparent: true,
  depthWrite: false,
  blending: THREE.NormalBlending,
  uniforms: {
    uTime: { value: 0 },
    uShake: { value: 0 },
    uScale: { value: 1200 },
    uTop: { value: 0.92 },
    uRange: { value: 1.5 },
    uMaxRadius: { value: 0.96 },
    uSway: { value: 0.04 },
    uColor: { value: new THREE.Color('#e8f1ff') },
    uOpacity: { value: 0.78 },
  },
})

export default function Snowfall({ reducedMotion = false }) {
  const { camera, gl } = useThree()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    snowMaterial.uniforms.uTime.value = reducedMotion ? time * 0.18 : time
    snowMaterial.uniforms.uShake.value = sceneBus.shake
    snowMaterial.uniforms.uScale.value =
      gl.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2))
  })

  return <points geometry={snowGeometry} material={snowMaterial} frustumCulled={false} />
}

