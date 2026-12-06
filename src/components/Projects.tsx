import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Clock3, MapPin, Monitor, Smartphone } from 'lucide-react'
import { motion } from 'motion/react'
import { businesses, businessJourney } from '../content/businesses'
import { aiProjects } from '../content/aiProjects'
import { Icon, SectionHeader, Stepper, Tilt } from '../ui'
import { BusinessImage } from './Profile'
import { AnimatedScene } from './AnimatedScene'

type Business = typeof businesses[number]

function ArchitecturalVisual({ item }: { item: Business }) {
  const [mode, setMode] = useState('product')
  const views = [['product', 'Product'], ['model', '3D'], ['site', 'Website']]
  return <>
    <div className="business-media">
      {mode === 'product' && <BusinessImage image={item.image} alt={item.imageAlt} />}
      {mode === 'model' && <AnimatedScene kind="architecture" variant={item.visual} fallback={<div className={`architecture-fallback ${item.visual}`} />} />}
      {mode === 'site' && <div className="device-showcase" aria-label={`Illustrative website concept for ${item.name}`}>
        <div className="device desktop-device"><div><Monitor size={13} /><b>{item.name}</b></div><BusinessImage image={item.image} alt="" /><span>{item.industry}</span></div>
        <div className="device mobile-device"><div><Smartphone size={13} /></div><BusinessImage image={item.image} alt="" /><span>Product range</span></div>
      </div>}
      <span className="illustration-label">{mode === 'site' ? 'Illustrative website mockup' : mode === 'model' ? 'Illustrative 3D model' : 'Illustrative product concept'}</span>
    </div>
    <div className="view-switch" role="group" aria-label={`${item.name} project visual`}>{views.map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{label}</button>)}</div>
  </>
}

export function BusinessGrowth() {
  const [stage, setStage] = useState(0)
  const steps = ['Define what the business offers and who it serves.', 'Give the business a recognisable presence online.', 'Build a home for products, services and enquiries.', 'Make the business discoverable through search and social channels.', 'Give prospective customers a clear way to get in touch.', 'Use feedback and enquiry data to refine the approach.']
  return <section className="section section-lined" id="business" tabIndex={-1}><div className="wrap">
    <SectionHeader eyebrow="Small business growth" title="Empowering Small Businesses Through Digital Growth" copy="Helping emerging businesses establish a professional digital identity, strengthen their online presence and build a foundation for sustainable growth." />
    <div className="business-grid">{businesses.map(item => <Tilt key={item.name} className="business-card">
      <ArchitecturalVisual item={item} />
      <div className="business-content"><p className="eyebrow subdued">{item.industry}</p><h3>{item.name}</h3><p>{item.description}</p>
        <details><summary>View project scope <ChevronDown size={16} /></summary><p className="scope-note">Delivery status is unspecified for individual work areas.</p><ul className="pills">{item.scope.map(point => <li key={point}>{point}</li>)}</ul></details>
      </div>
    </Tilt>)}</div>
    <div className="journey"><h3>The small-business growth journey</h3><Stepper items={businessJourney} active={stage} onChange={setStage} label="Business growth journey" /><motion.div className="journey-progress" aria-hidden="true" animate={{ width: `${(stage + 1) * 100 / steps.length}%` }} /><p aria-live="polite">{steps[stage]}</p></div>
  </div></section>
}

const people = ['Avery S.', 'Jordan K.', 'Sam R.']
const pipeline = ['New lead', 'Qualified', 'Follow up', 'In review']

function AttendanceDemo() {
  const [index, setIndex] = useState(0)
  const [log, setLog] = useState<Record<number, string>>({})
  const timestamp = log[index]
  return <div className="app-preview">
    <div className="app-preview-head"><span><Clock3 size={16} /> Attendance console</span><small>Demo data</small></div>
    <div className="preview-content"><label>Sample employee<select value={index} onChange={event => setIndex(Number(event.target.value))}>{people.map((name, i) => <option value={i} key={name}>{name}</option>)}</select></label>
    <div className="preview-row"><MapPin size={16} /><span>Geolocation check</span><b>{timestamp ? 'Demo verified' : 'Ready to simulate'}</b></div>
    <div className="preview-row"><Icon name="layout" size={16} /><span>Device data</span><b>{timestamp ? 'Demo device' : 'Awaiting check-in'}</b></div>
    <div className="preview-row"><Clock3 size={16} /><span>Timestamp</span><b>{timestamp || 'Pending'}</b></div>
    <button className="btn secondary" type="button" disabled={Boolean(timestamp)} onClick={() => setLog(current => ({ ...current, [index]: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }))}>Simulate check-in <ArrowRight size={16} /></button>
    <p className="demo-status" role="status">{timestamp ? 'Demo check-in recorded in this preview.' : 'Preview uses sample location and device data.'}</p></div>
  </div>
}

function CrmDemo() {
  const [stage, setStage] = useState(0)
  return <div className="app-preview">
    <div className="app-preview-head"><span><Icon name="layout" size={16} /> Sales pipeline</span><small>Demo data</small></div>
    <div className="preview-content"><div className="pipeline" role="group" aria-label="Sample lead stage">{pipeline.map((item, index) => <button key={item} type="button" aria-pressed={index === stage} onClick={() => setStage(index)}>{item}</button>)}</div>
    <motion.div className="sample-lead" key={stage} initial={{ x: 8, opacity: 0.7 }} animate={{ x: 0, opacity: 1 }}><span className="sample-avatar">DE</span><div><b>Demo enquiry</b><p>{pipeline[stage]}</p></div></motion.div>
    <button className="btn secondary" type="button" onClick={() => setStage(current => (current + 1) % pipeline.length)}>{stage === pipeline.length - 1 ? 'Reset demo pipeline' : 'Move to next stage'} <ArrowRight size={16} /></button>
    <p className="demo-status" role="status">Sample lead stage · {pipeline[stage]}. CRM features are in development.</p></div>
  </div>
}

export function AiProjects() {
  return <section className="section projects-section" id="projects" tabIndex={-1}><div className="wrap">
    <SectionHeader eyebrow="AI & technical development" title="Beyond Marketing — Building Intelligent Solutions" copy="Interactive previews of an attendance application and a sales CRM in development." />
    <div className="projects-grid">{aiProjects.map(project => <article className="project-tile" key={project.id}>
      <div className="project-copy"><div className="project-meta"><span>{project.status}</span><span>{project.role} <ArrowUpRight aria-hidden="true" size={14} /></span></div>
      <h3>{project.name}</h3><ul className="pills">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul><ul className="features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
      {project.id === 'attendance' ? <AttendanceDemo /> : <CrmDemo />}
    </article>)}</div>
  </div></section>
}
