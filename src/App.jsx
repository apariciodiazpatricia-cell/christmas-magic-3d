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

  return (
    <main className="app-shell">
      <ExperienceCanvas tier={tier} reducedMotion={reducedMotion} />
      <div className="season-greeting" aria-label="Felicitación">
        <p className="season-greeting__title">Feliz Navidad</p>
        <p className="season-greeting__subtitle">y un próspero Año Nuevo 2027</p>
      </div>
      <Controls onBackToStart={() => setShowIntro(true)} />
      <ChatReno />
      {showIntro ? <IntroOverlay onEnter={() => setShowIntro(false)} /> : null}
    </main>
  )
}
