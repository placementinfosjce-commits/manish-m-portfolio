import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Activity, ArrowRight, Building2, Code2, Globe2, Layers3, LayoutDashboard, Mountain, RadioTower, Search, Sparkles, Target, TrendingUp, Wallet } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

const icons = { activity: Activity, building: Building2, code: Code2, globe: Globe2, layers: Layers3, layout: LayoutDashboard, mountain: Mountain, radio: RadioTower, search: Search, sparkles: Sparkles, target: Target, trending: TrendingUp, wallet: Wallet }

export const asset = (path: string) => import.meta.env.BASE_URL + path

export function Icon({ name, size = 21 }: { name: string; size?: number }) {
  const Symbol = icons[name as keyof typeof icons] ?? Sparkles
  return <Symbol size={size} aria-hidden />
}

export function SectionHeader({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <header className="section-header"><p className="eyebrow"><i />{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</header>
}

export function useInView<T extends HTMLElement>(margin = '0px') {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: margin })
    observer.observe(node)
    return () => observer.disconnect()
  }, [margin])
  return [ref, visible] as const
}

export function Tilt({ children, className = '', tone }: { children: ReactNode; className?: string; tone?: string }) {
  const reduced = useReducedMotion()
  return <article className={`tilt ${className}`} data-tone={tone} onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse') return
    const target = event.currentTarget
    const bounds = target.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    target.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
    target.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
    target.style.setProperty('--pointer-x', `${x * 100}%`)
    target.style.setProperty('--pointer-y', `${y * 100}%`)
  }} onPointerLeave={event => {
    event.currentTarget.style.setProperty('--rx', '0deg')
    event.currentTarget.style.setProperty('--ry', '0deg')
  }}>{children}</article>
}

export function MagneticLink({ href, children }: { href: string; children: ReactNode }) {
  const reduced = useReducedMotion()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  return <motion.a className="btn primary" href={href} animate={position} transition={{ type: 'spring', stiffness: 220, damping: 20 }} onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    setPosition({ x: (event.clientX - box.left - box.width / 2) * 0.13, y: (event.clientY - box.top - box.height / 2) * 0.18 })
  }} onPointerLeave={() => setPosition({ x: 0, y: 0 })}>{children}<ArrowRight size={17} /></motion.a>
}

export function Stepper({ items, active, onChange, label }: { items: string[]; active: number; onChange: (value: number) => void; label: string }) {
  return <div className="stepper" role="group" aria-label={label}>{items.map((item, index) => <button type="button" key={item} aria-pressed={active === index} onClick={() => onChange(index)}><span className="step-number">{String(index + 1).padStart(2, '0')}</span>{item}</button>)}</div>
}

export const orbitStyle = (index: number, length: number) => {
  const angle = index / length * 2 * Math.PI - Math.PI / 2
  return { '--x': Math.cos(angle), '--y': Math.sin(angle) } as CSSProperties
}
