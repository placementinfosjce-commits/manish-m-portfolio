import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import { MathUtils, type Group } from 'three'
import type { SceneKind } from './AnimatedScene'

const position = (lat: number, lon: number, radius = 1.04): [number, number, number] => {
  const phi = MathUtils.degToRad(90 - lat)
  const theta = MathUtils.degToRad(lon + 180)
  return [-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)]
}
const markets = [position(12.3, 76.6), position(39, -98)]
const coastlines = [
  [[69, -166], [72, -132], [67, -91], [61, -64], [49, -54], [44, -67], [29, -81], [26, -97], [18, -88], [9, -80], [15, -93], [27, -114], [48, -124], [59, -139], [69, -166]],
  [[9, -80], [10, -63], [2, -50], [-7, -35], [-23, -43], [-41, -64], [-55, -68], [-42, -74], [-16, -76], [0, -80], [9, -80]],
  [[36, -10], [44, -9], [52, 3], [59, 7], [71, 29], [68, 54], [73, 78], [75, 116], [69, 151], [65, 173], [58, 157], [44, 142], [29, 123], [21, 111], [8, 106], [2, 102], [13, 97], [22, 89], [9, 77], [22, 69], [25, 56], [12, 44], [29, 33], [35, 22], [38, 6], [36, -10]],
  [[36, -10], [37, 10], [32, 31], [13, 45], [10, 51], [-12, 42], [-34, 26], [-29, 17], [-17, 11], [3, 9], [5, -3], [15, -17], [30, -12], [36, -10]],
  [[-12, 132], [-13, 146], [-27, 153], [-39, 145], [-34, 123], [-24, 113], [-15, 124], [-12, 132]],
].map(coast => coast.flatMap(([lat, lon], index) => {
  const next = coast[index + 1]
  if (!next) return [position(lat, lon, 1.015)]
  return [0, 0.25, 0.5, 0.75].map(t => position(lat + (next[0] - lat) * t, lon + (next[1] - lon) * t, 1.015))
}))
const arc = Array.from({ length: 31 }, (_, index) => {
  const t = index / 30
  return position(12.3 + 26.7 * t + 29 * Math.sin(t * Math.PI), 76.6 - 174.6 * t, 1.03 + 0.25 * Math.sin(t * Math.PI))
})

function Globo() {
  return <group>
    <mesh><sphereGeometry args={[1, 28, 18]} /><meshBasicMaterial color="#07152b" transparent opacity={0.72} /></mesh>
    <mesh><sphereGeometry args={[1.008, 28, 18]} /><meshBasicMaterial color="#4a91ff" wireframe transparent opacity={0.24} /></mesh>
    {coastlines.map((coast, index) => <Line key={index} points={coast} color="#7aaeff" lineWidth={1.15} transparent opacity={0.68} />)}
    <mesh rotation={[Math.PI / 2.7, 0, 0.5]}><torusGeometry args={[1.26, 0.006, 6, 64]} /><meshBasicMaterial color="#478aff" transparent opacity={0.55} /></mesh>
    <Line points={arc} color="#3ae2fa" lineWidth={1.5} transparent opacity={0.85} />
    {markets.map((point, index) => <mesh key={index} position={point}><sphereGeometry args={[0.054, 10, 8]} /><meshBasicMaterial color={index ? '#8b8dff' : '#60e9ff'} /></mesh>)}
  </group>
}

function Core() {
  return <>
    <mesh><icosahedronGeometry args={[0.95, 2]} /><meshStandardMaterial color="#101b5a" emissive="#1e2b82" metalness={0.55} roughness={0.36} /></mesh>
    <mesh><icosahedronGeometry args={[1.015, 2]} /><meshBasicMaterial color="#628bff" wireframe transparent opacity={0.37} /></mesh>
    {[0.5, 1.25, 2.3].map((angle, index) => <mesh key={angle} rotation={[angle, index * 0.85, 0]}><torusGeometry args={[1.24 + index * 0.13, 0.007, 6, 76]} /><meshBasicMaterial color={index === 1 ? '#9379ff' : '#56bfff'} transparent opacity={0.65} /></mesh>)}
  </>
}

function Architecture({ variant }: { variant?: string }) {
  const columns = variant === 'facade' ? 5 : variant === 'mesh' ? 13 : 2
  const rows = variant === 'facade' ? 4 : 1
  return <group rotation={[0.13, -0.36, -0.05]}>
    <mesh position={[0, 0, -0.045]}><boxGeometry args={[2.4, 1.75, 0.035]} /><meshStandardMaterial color="#186299" emissive="#103d64" metalness={0.46} roughness={0.3} transparent opacity={0.66} /></mesh>
    {Array.from({ length: columns + 1 }, (_, index) => <mesh key={`c${index}`} position={[-1.2 + index * 2.4 / columns, 0, 0]}><boxGeometry args={[variant === 'mesh' && index > 0 && index < columns ? 0.024 : 0.061, 1.8, 0.12]} /><meshStandardMaterial color="#9cb7dd" metalness={0.75} roughness={0.3} /></mesh>)}
    {Array.from({ length: rows + 1 }, (_, index) => <mesh key={`r${index}`} position={[0, -0.9 + index * 1.8 / rows, 0]}><boxGeometry args={[2.45, 0.061, 0.12]} /><meshStandardMaterial color="#9cb7dd" metalness={0.75} roughness={0.3} /></mesh>)}
  </group>
}

function Model({ kind, variant }: { kind: SceneKind; variant?: string }) {
  const group = useRef<Group>(null)
  const stars = useMemo(() => new Float32Array(Array.from({ length: 150 }, (_, index) => Math.sin(index * 17.89 + 2.4) * 2.35)), [])
  useFrame(({ pointer, camera }, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * (kind === 'globe' ? 0.32 : 0.17)
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -0.1 + pointer.y * 0.2, 3, delta)
    camera.position.x = MathUtils.damp(camera.position.x, pointer.x * 0.3, 3, delta)
    const scroll = Number(document.documentElement.style.getPropertyValue('--scroll-scene')) || 0
    camera.position.z = MathUtils.damp(camera.position.z, 4.8 - scroll * 0.45, 3, delta)
    camera.lookAt(0, 0, 0)
  })
  return <>
    <ambientLight intensity={1.6} /><directionalLight position={[3, 4, 4]} color="#b2d9ff" intensity={3} /><pointLight position={[-3, -1, 2]} color="#8b5cf6" intensity={13} />
    {kind !== 'architecture' && <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars, 3]} /></bufferGeometry><pointsMaterial color="#8bc2ff" size={0.019} transparent opacity={0.48} /></points>}
    <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.35}><group ref={group} rotation={[0, kind === 'globe' ? 0.9 : 0, 0]}>
      {kind === 'globe' ? <Globo /> : kind === 'core' ? <Core /> : <Architecture variant={variant} />}
    </group></Float>
  </>
}

export default function Scene({ kind, variant, active, pixelRatio, onReady, onContextLost }: {
  kind: SceneKind
  variant?: string
  active: boolean
  pixelRatio: number
  onReady: () => void
  onContextLost: () => void
}) {
  const surface = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => () => surface.current?.removeEventListener('webglcontextlost', onContextLost), [onContextLost])
  return <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, pixelRatio]} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }} camera={{ position: [0, 0, 4.8], fov: 43 }} fallback={null} onCreated={({ gl }) => {
    surface.current = gl.domElement
    gl.domElement.addEventListener('webglcontextlost', onContextLost, { once: true })
    onReady()
  }}><Model kind={kind} variant={variant} /></Canvas>
}
