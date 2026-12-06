import { Component, lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { useInView } from '../ui'

const Scene = lazy(() => import('./Scene'))

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export type SceneKind = 'globe' | 'core' | 'architecture'

export function AnimatedScene({ kind, variant, fallback }: { kind: SceneKind; variant?: string; fallback: ReactNode }) {
  const [ref, visible] = useInView<HTMLDivElement>()
  const [enabled, setEnabled] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)
  const [pixelRatio, setPixelRatio] = useState(1)
  const reduced = useReducedMotion()
  const onReady = useCallback(() => setReady(true), [])
  const onContextLost = useCallback(() => {
    setReady(false)
    setEnabled(false)
  }, [])
  useEffect(() => {
    const policy = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const canvas = document.createElement('canvas')
    const context = !policy.matches && !connection?.saveData ? canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) : null
    setEnabled(Boolean(context))
    setPixelRatio(matchMedia('(pointer: coarse)').matches || navigator.hardwareConcurrency <= 4 ? 1 : 1.35)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  }, [])
  useEffect(() => {
    if (enabled && visible && !reduced) setLoaded(true)
  }, [enabled, visible, reduced])
  return <div className="scene-host" ref={ref} aria-hidden="true">
    <div className="scene-fallback" hidden={ready && enabled && !reduced}>{fallback}</div>
    {enabled && loaded && !reduced && <SceneBoundary><Suspense fallback={null}><Scene kind={kind} variant={variant} active={visible} pixelRatio={pixelRatio} onReady={onReady} onContextLost={onContextLost} /></Suspense></SceneBoundary>}
  </div>
}
