import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { animate, useReducedMotion } from 'motion/react'
import { Icon, SectionHeader, Tilt, useInView } from '../ui'
import { personal, metrics } from '../content/personal'
import { caseStudies } from '../content/caseStudies'

const CampaignChart = lazy(() => import('./CampaignChart'))
const number = (value: number, fraction = false) => value.toLocaleString('en-IN', { minimumFractionDigits: fraction ? 2 : 0, maximumFractionDigits: fraction ? 2 : 0 })

function Counter({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const [ref, visible] = useInView<HTMLSpanElement>()
  const [current, setCurrent] = useState(value)
  const reduced = useReducedMotion()
  const played = useRef(false)
  useEffect(() => {
    if (!visible || played.current || reduced) return
    played.current = true
    const control = animate(0, value, { duration: 0.9, ease: 'easeOut', onUpdate: setCurrent })
    return () => { control.stop(); setCurrent(value) }
  }, [value, visible, reduced])
  return <span ref={ref}><span className="sr-only">{prefix}{number(value, !Number.isInteger(value))}{suffix}</span><span aria-hidden="true">{prefix}{number(current, !Number.isInteger(value))}{suffix}</span></span>
}

export function Dashboard() {
  if (!personal.showCampaignMetrics) return <section id="performance" className="wrap public-summary"><SectionHeader eyebrow="Performance dashboard" title="Paid media across India and the US" copy="Campaign management, campaign optimisation and conversion measurement across B2B and B2C." /></section>
  return <section id="performance" className="dashboard wrap" aria-label="Performance dashboard">
    <div className="dashboard-heading"><p className="eyebrow"><i /> PERFORMANCE DASHBOARD</p><span>Resume-reported campaign metrics</span></div>
    <div className="metric-strip">{metrics.map(metric => <div className="headline-metric" key={metric.label}>
      <Icon name={metric.icon} size={17} />
      <div className="metric-value"><Counter {...metric} /> {metric.unit && <small>{metric.unit}</small>}</div>
      <div className="metric-label">{metric.label}</div>
    </div>)}</div>
    <details className="analytics-detail">
      <summary>Explore conversion rates <ChevronDown size={17} /></summary>
      <div className="analytics-grid">
        <div className="meter"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="29" /><circle cx="36" cy="36" r="29" pathLength="100" strokeDasharray="5 100" /></svg><div><strong>5%</strong><span>Google Search CTR</span></div></div>
        <div className="meter"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="29" /><circle cx="36" cy="36" r="29" pathLength="100" strokeDasharray="15 100" /><circle cx="36" cy="36" r="29" pathLength="100" strokeDasharray="10 100" /></svg><div><strong>10%–15%</strong><span>Reported campaign conversion rate</span></div></div>
        <div className="mini-funnel"><strong>Google Search funnel</strong><span>LaundryCare.biz campaign snapshot</span><div><b>40,000 impressions</b><b>2,000 clicks</b><b>200 forms</b></div></div>
      </div>
    </details>
  </section>
}

type Case = typeof caseStudies[number]
const chartModes = new Set(['LaundryCare.biz', 'Archish Fertility and IVF'])

function CaseCard({ study }: { study: Case }) {
  const id = useId()
  const [expanded, setExpanded] = useState(false)
  return <Tilt className="case-card" tone={study.tone}>
    <div className="case-visual"><span className="icon-box"><Icon name={study.icon} size={24} /></span><span className="market-label"><i />{study.market}</span><div className="case-grid-art" aria-hidden="true" /></div>
    <div className="case-body"><p className="eyebrow subdued">{study.industry}</p><h3>{study.name}</h3><p className="case-services">{study.services}</p>
    {personal.showCampaignMetrics && <div className="case-key"><strong>{study.highlight}</strong><span>{study.highlightLabel}</span></div>}
    <button className="text-link case-open" type="button" aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(value => !value)}>{expanded ? 'Close case study' : 'View case study'} {expanded ? <ChevronDown size={17} /> : <ArrowUpRight size={16} />}</button>
    <div id={id} hidden={!expanded}><p className="case-details">{study.details}</p>
      {personal.showCampaignMetrics && <>
        <dl className="case-data">{study.metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        {expanded && <><p className="chart-label">{chartModes.has(study.name) ? 'Reported campaign snapshot' : 'Reported campaign counts'}</p><Suspense fallback={<p className="chart-label">Loading chart…</p>}><CampaignChart data={study.chart} /></Suspense></>}
      </>}
    </div>
    </div>
  </Tilt>
}

const filters = [
  { name: 'Industry', options: [...new Set(caseStudies.map(study => study.industry))] },
  { name: 'Platform', options: [...new Set(caseStudies.flatMap(study => study.platforms))] },
  { name: 'Market', options: ['India', 'United States'] },
]
const initialFilters = { Industry: '', Platform: '', Market: '' }

export function Cases() {
  const [values, setValues] = useState(initialFilters)
  const [edges, setEdges] = useState({ start: true, end: false })
  const rail = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const results = caseStudies.filter(study => (!values.Industry || study.industry === values.Industry) && (!values.Platform || study.platforms.includes(values.Platform)) && (!values.Market || study.market === values.Market))
  useEffect(() => {
    const element = rail.current
    if (!element) return
    const updateEdges = () => setEdges({
      start: element.scrollLeft < 2,
      end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
    })
    updateEdges()
    const observer = new ResizeObserver(updateEdges)
    observer.observe(element)
    element.addEventListener('scroll', updateEdges, { passive: true })
    return () => {
      observer.disconnect()
      element.removeEventListener('scroll', updateEdges)
    }
  }, [values])
  function advance(direction: -1 | 1) {
    const element = rail.current
    const card = element?.querySelector<HTMLElement>('.case-card')
    if (element && card) element.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: reduced ? 'instant' : 'smooth' })
  }
  return <section className="section cases-section" id="cases" tabIndex={-1}><div className="wrap">
    <SectionHeader eyebrow="Selected client work" title="Real Campaigns. Measurable Results." copy="Six client portfolios across Google Ads, Meta Ads and SEO in India and the United States." />
    <div className="case-toolbar"><div className="case-filters"><SlidersHorizontal size={17} aria-hidden="true" />{filters.map(({ name, options }) => <label key={name}><span className="sr-only">{name}</span><select value={values[name as keyof typeof values]} onChange={event => {
      setValues(current => ({ ...current, [name]: event.target.value }))
      if (rail.current) rail.current.scrollLeft = 0
    }}><option value="">All {name === 'Industry' ? 'industries' : name.toLowerCase() + 's'}</option>{options.map(value => <option key={value}>{value}</option>)}</select></label>)}</div>
    <div className="rail-controls"><span aria-live="polite">{results.length} {results.length === 1 ? 'case study' : 'case studies'}</span><button type="button" aria-label="Previous case study" onClick={() => advance(-1)} disabled={results.length < 2 || edges.start}><ArrowLeft size={17} /></button><button type="button" aria-label="Next case study" onClick={() => advance(1)} disabled={results.length < 2 || edges.end}><ArrowRight size={17} /></button></div></div>
    {results.length ? <div className="case-rail" ref={rail} tabIndex={0} role="region" aria-label="Case study carousel" onKeyDown={event => {
      if (event.target !== event.currentTarget) return
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); advance(event.key === 'ArrowRight' ? 1 : -1) }
    }}>{results.map(study => <CaseCard key={study.name} study={study} />)}</div> : <div className="empty-results"><p>No case studies match this combination.</p><button className="btn secondary" type="button" onClick={() => setValues(initialFilters)}>Clear filters</button></div>}
  </div></section>
}
