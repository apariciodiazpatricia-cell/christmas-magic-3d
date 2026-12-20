import { Environment, Lightformer } from '@react-three/drei'
import { ENVIRONMENT } from './sceneConfig'

export default function EnvironmentRig({ resolution = 256 }) {
  return (
    <Environment resolution={resolution} frames={1} background={false}>
      {ENVIRONMENT.lightformers.map((lightformer, index) => (
        <Lightformer
          key={index}
          form={lightformer.form}
          intensity={lightformer.intensity}
          color={lightformer.color}
          position={lightformer.position}
          rotation={lightformer.rotation}
          scale={lightformer.scale}
        />
      ))}
    </Environment>
  )
}
