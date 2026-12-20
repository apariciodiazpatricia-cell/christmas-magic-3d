import * as THREE from 'three'

export function createLathe(profile, segments = 32) {
  const points = profile.map(([x, y]) => new THREE.Vector2(x, y))
  return new THREE.LatheGeometry(points, segments)
}

export function createCap(radius, thetaLength = Math.PI * 0.55, segments = 24) {
  return new THREE.SphereGeometry(radius, segments, 14, 0, Math.PI * 2, 0, thetaLength)
}
