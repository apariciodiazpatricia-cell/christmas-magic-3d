import { useState } from 'react'
import { useDeviceTier, usePrefersReducedMotion } from './hooks/useDeviceTier'
import ExperienceCanvas from './features/snow-globe/scene/ExperienceCanvas'
import Controls from './features/ui/components/Controls'
import IntroOverlay from './features/ui/components/IntroOverlay'
import ChatReno from './features/ui/components/ChatReno'

export default function App() {
  const tier = useDeviceTier()
  const reducedMotion = usePrefersReducedMotion()
  const [showIntro, setShowIntro] = useState(true)
  const [snowEnabled, setSnowEnabled] = useState(true)
  const [autoRotate, setAutoRotate] = useState(!reducedMotion)

  return (
    <main className="app-shell">
      <ExperienceCanvas
        tier={tier}
        reducedMotion={reducedMotion}
        snowEnabled={snowEnabled}
        autoRotate={autoRotate}
        entered={!showIntro}
      />
      <div className="season-greeting" aria-label="Felicitación">
        <p className="season-greeting__title">Feliz Navidad</p>
        <p className="season-greeting__subtitle">y un próspero Año Nuevo 2027</p>
      </div>
      <Controls
        onBackToStart={() => setShowIntro(true)}
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled((value) => !value)}
        autoRotate={autoRotate}
        onToggleRotate={() => setAutoRotate((value) => !value)}
      />
      <ChatReno />
      {showIntro ? <IntroOverlay onEnter={() => setShowIntro(false)} /> : null}
    </main>
  )
}
