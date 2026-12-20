export const GLOBE = {
  radius: 1,
  groundY: -0.55,
  baseBottomY: -1.46,
}

export const CONTENT = {
  minY: -1.52,
  maxY: 1.3,
  width: 2.3,
}

export const CAMERA = {
  fov: 32,
  targetY: -0.14,
  lift: 0.5,
  margin: 1.14,
}

export const TIMING = {
  entrance: 2.4,
  bobSpeed: 0.65,
  bobAmount: 0.035,
  rimSpeed: 0.7,
  rimAmount: 0.08,
  skySpeed: 0.24,
}

export const FOG = {
  color: '#070d1c',
  density: 0.045,
}

export const FLOOR = {
  y: GLOBE.baseBottomY,
  radius: 46,
  segments: 72,
  glowRadius: 3.6,
  glowSegments: 48,
  glowOpacity: 0.05,
  glowColor: '#ffd9a0',
  reflector: {
    blur: [360, 90],
    resolution: 512,
    mixBlur: 1.1,
    mixStrength: 16,
    roughness: 0.85,
    depthScale: 1.05,
    minDepthThreshold: 0.35,
    maxDepthThreshold: 1.3,
    color: '#060b16',
    metalness: 0.55,
    mirror: 0.32,
  },
  plain: {
    color: '#060b16',
    roughness: 0.72,
    metalness: 0.3,
    envMapIntensity: 0.15,
  },
  contact: {
    scale: 3.6,
    blur: 2.8,
    opacity: 0.5,
    far: 1.2,
    resolution: 512,
    color: '#02040c',
  },
}

export const SKY = {
  radius: 46,
  widthSegments: 32,
  heightSegments: 24,
  zenith: '#02040a',
  horizon: '#0a1428',
  glowEmerald: '#0e7a5f',
  glowBlue: '#2a5fa8',
  glowWarm: '#8a6a3f',
}

export const LIGHTING = {
  ambient: { intensity: 0.3, color: '#8ea6d8' },
  key: {
    position: [5.5, 7.5, 4.5],
    angle: 0.6,
    penumbra: 0.9,
    decay: 2,
    distance: 44,
    intensity: 340,
    color: '#ffd9a0',
    mapSize: 1024,
    bias: -0.0004,
    normalBias: 0.02,
    entrance: 0.2,
  },
  fill: { position: [-6.5, 4, -2.5], intensity: 0.6, color: '#4a90e2' },
  rim: {
    position: [-1.6, 3.4, -5.4],
    intensity: 70,
    distance: 17,
    decay: 2,
    color: '#4a90e2',
  },
}

export const ENVIRONMENT = {
  lightformers: [
    {
      form: 'rect',
      intensity: 1.4,
      color: '#bcd4ff',
      position: [0, 2.5, -7],
      scale: [10, 6, 1],
    },
    {
      form: 'rect',
      intensity: 2.6,
      color: '#ffe3bd',
      position: [7, 4, 1],
      rotation: [0, -Math.PI / 2, 0],
      scale: [7, 3.4, 1],
    },
    {
      form: 'rect',
      intensity: 1.6,
      color: '#9fc4ff',
      position: [-7, 3, 0.5],
      rotation: [0, Math.PI / 2, 0],
      scale: [6, 3, 1],
    },
    {
      form: 'circle',
      intensity: 1.8,
      color: '#fff6e6',
      position: [0, 8, 0],
      rotation: [Math.PI / 2, 0, 0],
      scale: [6, 6, 1],
    },
    {
      form: 'ring',
      intensity: 1.2,
      color: '#ffd9a0',
      position: [0, 1.6, 4],
      rotation: [-Math.PI / 2, 0, 0],
      scale: [5, 5, 1],
    },
  ],
}

export const GLASS = {
  material: {
    transmission: 1,
    thickness: 0.14,
    roughness: 0.075,
    ior: 1.22,
    chromaticAberration: 0.04,
    anisotropicBlur: 0.055,
    distortion: 0,
    distortionScale: 0.2,
    temporalDistortion: 0,
    color: '#ffffff',
    attenuationColor: '#bcd8ff',
    attenuationDistance: 7,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.1,
  },
  rim: {
    color: '#bcd6ff',
    base: 0.14,
    entrance: 0.42,
    scale: 1.004,
  },
}

export const POST = {
  bloom: {
    intensity: 0.5,
    luminanceThreshold: 1.6,
    luminanceSmoothing: 0.5,
    mipmapBlur: true,
    radius: 0.72,
  },
  vignette: { offset: 0.2, darkness: 0.6 },
  noise: { opacity: 0.028 },
}

export const QUALITY = {
  high: {
    dpr: [1, 2],
    antialias: true,
    shadows: true,
    reflector: true,
    multisampling: 4,
    transmissionSamples: 6,
    environmentResolution: 256,
    post: true,
  },
  medium: {
    dpr: [1, 1.6],
    antialias: false,
    shadows: false,
    reflector: false,
    multisampling: 4,
    transmissionSamples: 4,
    environmentResolution: 128,
    post: true,
  },
  low: {
    dpr: [1, 1],
    antialias: true,
    shadows: false,
    reflector: false,
    multisampling: 0,
    transmissionSamples: 2,
    environmentResolution: 96,
    post: false,
  },
}
