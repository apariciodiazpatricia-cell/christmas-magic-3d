import { EffectComposer, Bloom, Vignette, Noise, ToneMapping } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { POST } from './sceneConfig'

export default function PostEffects({ enabled = true, multisampling = 0 }) {
  if (!enabled) return null

  return (
    <EffectComposer multisampling={multisampling}>
      <ToneMapping />
      <Bloom {...POST.bloom} />
      <Vignette {...POST.vignette} />
      <Noise opacity={POST.noise.opacity} premultiply blendFunction={BlendFunction.OVERLAY} />
    </EffectComposer>
  )
}
