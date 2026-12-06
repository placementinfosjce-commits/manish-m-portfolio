import { useState } from 'react'
import { ArrowUpRight, Award, ChevronDown, GraduationCap, MapPin } from 'lucide-react'
import { asset, Icon, SectionHeader, Stepper, Tilt, orbitStyle } from '../ui'
import { AnimatedScene } from './AnimatedScene'
import { personal, strategy } from '../content/personal'
import { skills } from '../content/skills'
import { ecosystem, advantages } from '../content/ecosystem'
import { experience } from '../content/experience'
import { education } from '../content/education'
import { certifications } from '../content/certifications'

export function About() {
  const [stage, setStage] = useState(0)
  return <section className="section" id="about" tabIndex={-1}><div className="wrap about-layout">
    <div><SectionHeader eyebrow="About me" title="Where Marketing Meets Technology" /><div className="about-copy">{personal.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><span className="location-tag"><MapPin size={16} />{personal.location}</span></div>
    <div className="strategy-panel"><h3>My growth process</h3><Stepper items={strategy.map(([name]) => name)} active={stage} onChange={setStage} label="Marketing process stages" /><p className="step-description" aria-live="polite">{strategy[stage][1]}</p></div>
  </div></section>
}

export function Expertise() {
  return <section className="section section-lined" id="expertise" tabIndex={-1}><div className="wrap">
    <SectionHeader eyebrow="Expertise" title="The digital growth toolkit" copy="From paid acquisition and search visibility to conversion tracking, websites and AI-assisted workflows." />
    <div className="skills-grid">{skills.map((skill, index) => <Tilt key={skill.title} className={`skill-card skill-${index}`} tone={skill.tone}><div className="skill-head"><span className="icon-box"><Icon name={skill.icon} /></span><ArrowUpRight size={16} aria-hidden="true" /></div><h3>{skill.title}</h3><p>{skill.description}</p><details><summary>Explore capabilities <ChevronDown size={16} /></summary><ul className="pills">{skill.tools.map(item => <li key={item}>{item}</li>)}</ul></details></Tilt>)}</div>
  </div></section>
}

export function Experience() {
  return <section className="section section-lined" id="experience" tabIndex={-1}><div className="wrap">
    <SectionHeader eyebrow="Experience" title="A career in digital growth" />
    <div className="career-layout"><div className="career-timeline">{experience.map(item => <article key={item.role} className="career-card"><div className="career-dot" /><p className="eyebrow subdued">{item.date}</p><h3>{item.role}</h3><p className="career-company">{item.company}{item.location && ` · ${item.location}`}</p><ul>{item.items.map(point => <li key={point}>{point}</li>)}</ul></article>)}</div>
    <div className="credentials"><h3>Education &amp; certifications</h3>{[...education.map(item => ({ ...item, Icon: GraduationCap })), ...certifications.map(item => ({ ...item, Icon: Award }))].map(({ name, institution, Icon: Symbol }) => <Tilt className="credential" key={name}><Symbol size={20} aria-hidden="true" /><div><h4>{name}</h4><p>{institution}</p></div></Tilt>)}</div></div>
  </div></section>
}

export function Ecosystem() {
  const [active, setActive] = useState(0)
  const selected = ecosystem[active]
  return <section className="section ecosystem-section" aria-labelledby="ecosystem-title"><div className="wrap ecosystem-layout">
    <div><p className="eyebrow"><i /> MARKETING ECOSYSTEM</p><h2 id="ecosystem-title">How the capabilities connect</h2><p className="section-copy">Choose a capability to see where it fits in the growth process.</p>
      <div className="orbit-detail" aria-live="polite"><span className="icon-box"><Icon name={selected.icon} /></span><div><h3>{selected.name}</h3><p>{selected.description}</p></div></div>
    </div>
    <div className="orbit-board" role="group" aria-label="Digital growth capabilities">
      <div className="orbit-track" aria-hidden="true" /><div className="orbit-core"><AnimatedScene kind="core" fallback={<div className="core-fallback" />} /><span>DIGITAL<br />GROWTH</span></div>
      {ecosystem.map((item, index) => <button type="button" className="orbit-node" style={orbitStyle(index, ecosystem.length)} key={item.name} aria-pressed={active === index} onClick={() => setActive(index)}><Icon name={item.icon} size={17} /><span>{item.name}</span></button>)}
    </div>
  </div></section>
}

export function Advantages() {
  return <section className="section section-lined"><div className="wrap"><SectionHeader eyebrow="Why work with me?" title="I Don’t Just Run Ads. I Build Digital Growth Systems." />
    <div className="bento">{advantages.map(([title, copy], index) => <Tilt className="bento-card" key={title} tone={index % 2 ? 'violet' : 'blue'}><Icon name={['activity', 'globe', 'layers', 'code', 'sparkles', 'building', 'target', 'trending'][index]} /><h3>{title}</h3><p>{copy}</p></Tilt>)}</div>
  </div></section>
}

export function BusinessImage({ image, alt }: { image: string; alt: string }) {
  return image ? <img src={asset(image)} alt={alt} loading="lazy" width="712" height="700" /> : null
}
