import { useState } from 'react'
import { useShake } from '../../../hooks/useShake'
import { sceneBus } from '../../snow-globe/state/sceneBus'
import { pickMessage } from '../../messages/utils/pickMessage'
import { isMusicPlaying, pauseMusic, playMusic } from '../../audio/christmasMusic'

const STATUS_LABELS = {
  idle: '',
  active: 'Sensor de movimiento activo',
  unsupported: 'Sensor de movimiento no disponible',
  denied: 'Permiso de movimiento denegado',
}

export default function Controls({ onBackToStart }) {
  const { motionState, triggerShake, requestMotionPermission } = useShake()
  const [hint, setHint] = useState('')
  const [lightsOn, setLightsOn] = useState(sceneBus.lightsOn)
  const [musicOn, setMusicOn] = useState(isMusicPlaying())
  const [message, setMessage] = useState('')

  const handleShake = async () => {
    triggerShake(1)
    const result = await requestMotionPermission()
    if (result === 'unsupported') {
      setHint('El movimiento físico no está disponible en este dispositivo. Puedes usar el botón.')
    } else if (result === 'denied') {
      setHint('No se concedió permiso para el sensor. Puedes usar el botón.')
    } else {
      setHint('')
    }
  }

  const handleLights = () => {
    const next = !sceneBus.lightsOn
    sceneBus.lightsOn = next
    setLightsOn(next)
  }

  const handleMusic = async () => {
    if (musicOn) {
      pauseMusic()
      setMusicOn(false)
      return
    }
    const started = await playMusic()
    setMusicOn(started)
    if (started) {
      setHint('Si no escuchas la música, activa el sonido de tu dispositivo.')
    }
  }

  const handleMessage = () => {
    setMessage(pickMessage())
  }

  return (
    <div className="controls">
      <div className="controls__row">
        <button type="button" className="controls__button" onClick={handleShake}>
          Agitar la bola
        </button>
        <button
          type="button"
          className="controls__button controls__button--secondary"
          onClick={handleLights}
          aria-pressed={lightsOn}
        >
          {lightsOn ? 'Apagar luces' : 'Encender luces'}
        </button>
        <button
          type="button"
          className="controls__button controls__button--secondary"
          onClick={handleMusic}
          aria-pressed={musicOn}
        >
          {musicOn ? 'Pausar música' : 'Reproducir música'}
        </button>
        <button type="button" className="controls__button controls__button--secondary" onClick={handleMessage}>
          Leer mensaje
        </button>
        <button type="button" className="controls__button controls__button--secondary" onClick={onBackToStart}>
          Volver al inicio
        </button>
      </div>
      {message ? (
        <p className="controls__message" role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
      {hint ? <p className="controls__hint" role="status">{hint}</p> : null}
      {!hint && STATUS_LABELS[motionState] ? (
        <p className="controls__hint" role="status">{STATUS_LABELS[motionState]}</p>
      ) : null}
    </div>
  )
}
