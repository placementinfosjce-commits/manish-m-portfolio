import { useState, type FormEvent } from 'react'
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { personal } from '../content/personal'
import { socials } from '../content/socials'
import { asset, SectionHeader } from '../ui'
import { ResumeLink } from './Hero'
import { ReelJumpLink } from './Reels'

export function Contact() {
  const [prepared, setPrepared] = useState('')
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = [`Name: ${form.get('name')}`, `Email: ${form.get('email')}`, `Phone: ${form.get('phone') || '—'}`, `Company: ${form.get('company') || '—'}`, '', String(form.get('message'))].join('\n')
    const address = `mailto:${personal.email}?subject=${encodeURIComponent(`Portfolio enquiry — ${form.get('requirement')}`)}&body=${encodeURIComponent(body)}`
    setPrepared(address)
    window.location.href = address
  }
  return <section className="section contact-section" id="contact" tabIndex={-1}><div className="wrap contact-grid">
    <div><SectionHeader eyebrow="Get in touch" title="Let’s Build Something Extraordinary." copy="Looking for a performance marketer, digital growth strategist or AI-powered marketing professional? Let’s connect and explore new opportunities." />
    <address className="contact-address"><b>{personal.name}</b>{personal.email && <a href={`mailto:${personal.email}`}><Mail size={17} />{personal.email}</a>}{personal.phone && <a href={`tel:${personal.phone.replace(/\s/g, '')}`}><Phone size={17} />{personal.phone}</a>}<span><MapPin size={17} />{personal.location}</span></address>
    <div className="contact-links">
      {personal.email && <a className="btn secondary" href={`mailto:${personal.email}`}><Mail size={16} />Email Me</a>}
      {personal.phone && <a className="btn secondary" href={`tel:${personal.phone.replace(/\s/g, '')}`}><Phone size={16} />Call Me</a>}
      {personal.whatsapp && <a className="btn secondary" href={`https://wa.me/${personal.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp Me</a>}
      <ResumeLink />
      {socials.LinkedIn && <a className="btn secondary" href={socials.LinkedIn} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>}
      {socials.GitHub && <a className="btn secondary" href={socials.GitHub} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>}
    </div><ReelJumpLink /></div>
    {personal.email && <form className="contact-form" onSubmit={compose} onChange={() => { if (prepared) setPrepared('') }}>
      <h3>Tell me about your project</h3>
      <div className="form-fields"><label>Full Name<input name="name" autoComplete="name" required maxLength={120} /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={150} /></label><label>Phone Number<input name="phone" type="tel" autoComplete="tel" maxLength={36} /></label><label>Company Name<input name="company" autoComplete="organization" maxLength={140} /></label>
      <label className="form-wide">Requirement<select name="requirement" required defaultValue=""><option value="" disabled>Select a requirement</option><option>Performance marketing</option><option>SEO and growth</option><option>Website development</option><option>AI and automation</option><option>Career or collaboration</option><option>Other</option></select></label>
      <label className="form-wide">Message<textarea name="message" required rows={4} maxLength={1500} /></label></div>
      <button className="btn primary" type="submit">Open email draft <ArrowUpRight size={17} /></button>
      <p className="form-note" role="status">{prepared ? <>Send the draft from your email app. <a href={prepared}>Reopen draft</a></> : 'Opens a draft in your email app so you can review and send it.'}</p>
    </form>}
  </div></section>
}

export function Footer() {
  return <footer className="footer"><div className="wrap"><a className="wordmark" href="#home"><img width="28" height="28" src={asset('assets/mark.svg')} alt="" /><span>MANISH<span className="brand-accent">.M</span></span></a><p>Performance Marketing · Growth Strategy · AI Automation</p><a className="text-link" href="#home">Back to top <ArrowUp size={16} /></a></div></footer>
}
