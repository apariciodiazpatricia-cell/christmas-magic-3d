import { useCallback, useEffect, useRef, useState } from 'react'
import { sceneBus } from '../features/snow-globe/state/sceneBus'

const SHAKE_THRESHOLD = 18
const SHAKE_COOLDOWN = 700

export function useShake() {
  const [motionState, setMotionState] = useState('idle')
  const listeningRef = useRef(false)
  const lastShakeRef = useRef(0)

  const triggerShake = useCallback((strength = 1) => {
    sceneBus.shake = Math.min(1.4, sceneBus.shake + strength)
  }, [])

  const handleMotion = useCallback((event) => {
    const acceleration = event.accelerationIncludingGravity
    if (!acceleration) return
    const x = acceleration.x || 0
    const y = acceleration.y || 0
    const z = acceleration.z || 0
    const magnitude = Math.sqrt(x * x + y * y + z * z)
    const now = Date.now()
    if (magnitude > SHAKE_THRESHOLD && now - lastShakeRef.current > SHAKE_COOLDOWN) {
      lastShakeRef.current = now
      sceneBus.shake = Math.min(1.4, sceneBus.shake + 1)
    }
  }, [])

  const startListening = useCallback(() => {
    if (listeningRef.current) return
    if (typeof window === 'undefined' || typeof window.DeviceMotionEvent === 'undefined') {
      setMotionState('unsupported')
      return
    }
    window.addEventListener('devicemotion', handleMotion)
    listeningRef.current = true
    setMotionState('active')
  }, [handleMotion])

  const requestMotionPermission = useCallback(async () => {
    if (typeof window === 'undefined' || typeof window.DeviceMotionEvent === 'undefined') {
      setMotionState('unsupported')
      return 'unsupported'
    }

    const deviceMotion = window.DeviceMotionEvent
    if (typeof deviceMotion.requestPermission === 'function') {
      try {
        const result = await deviceMotion.requestPermission()
        if (result === 'granted') {
          startListening()
          return 'granted'
        }
        setMotionState('denied')
        return 'denied'
      } catch {
        setMotionState('denied')
        return 'denied'
      }
    }

    startListening()
    return 'granted'
  }, [startListening])

  useEffect(() => {
    return () => {
      if (listeningRef.current) {
        window.removeEventListener('devicemotion', handleMotion)
        listeningRef.current = false
      }
    }
  }, [handleMotion])

  return { motionState, triggerShake, requestMotionPermission }
}
