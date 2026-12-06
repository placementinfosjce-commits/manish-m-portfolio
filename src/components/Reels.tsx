import { useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from 'lucide-react'
import { reels } from '../content/reels'
import { SectionHeader } from '../ui'

const driveUrl = (fileId: string, mode: 'preview' | 'view') => `https://drive.google.com/file/d/${fileId}/${mode}`
const thumbnail = (fileId: string) => `https://drive.google.com/thumbnail?id=${fileId}&sz=w720`

export function Reels() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const playerToggle = useRef<HTMLButtonElement>(null)
  const closeToggle = useRef<HTMLButtonElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const current = reels[active]
  if (!current) return null
  const offsets = reels.length === 1 ? [0] : reels.length === 2 ? [0, 1] : [-1, 0, 1]

  function select(index: number) {
    const next = (index + reels.length) % reels.length
    if (next === active) return
    setPlaying(false)
    setActive(next)
  }

  function closePlayer() {
    setPlaying(false)
    requestAnimationFrame(() => playerToggle.current?.focus())
  }

  return <section className="section reels-section" id="reels" tabIndex={-1}>
    <div className="wrap">
      <div className="reels-heading">
        <SectionHeader eyebrow="Video portfolio" title="Reel Showcase" />
        <div className="reel-arrows">
          <button type="button" aria-label="Previous reel" disabled={reels.length < 2} onClick={() => select(active - 1)}><ArrowLeft size={19} /></button>
          <button type="button" aria-label="Next reel" disabled={reels.length < 2} onClick={() => select(active + 1)}><ArrowRight size={19} /></button>
        </div>
      </div>
      <div className="reel-carousel" role="region" aria-roledescription="carousel" aria-label="Portfolio reels"
        onKeyDown={event => {
          if (event.key === 'Escape' && playing) { event.preventDefault(); closePlayer(); return }
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault()
            select(active + (event.key === 'ArrowRight' ? 1 : -1))
          }
        }}>
        <div className="reel-stage" onTouchStart={event => {
          const touch = event.changedTouches[0]
          touchStart.current = { x: touch.clientX, y: touch.clientY }
        }} onTouchEnd={event => {
          if (!touchStart.current) return
          const touch = event.changedTouches[0]
          const x = touch.clientX - touchStart.current.x
          const y = touch.clientY - touchStart.current.y
          touchStart.current = null
          if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.2) select(active + (x < 0 ? 1 : -1))
        }} onTouchCancel={() => { touchStart.current = null }}>
          {offsets.map(offset => {
            const index = (active + offset + reels.length) % reels.length
            const reel = reels[index]
            return <article className={`reel-slide ${offset === 0 ? 'reel-current' : 'reel-side'}`} data-offset={offset} key={offset} aria-label={`${reel.title}, ${index + 1} of ${reels.length}`}>
              {offset === 0 && playing ? <div className="reel-player">
                <iframe key={reel.fileId} title={`${reel.title} · Google Drive player`} src={driveUrl(reel.fileId, 'preview')} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
                <button ref={closeToggle} type="button" className="reel-close" aria-label="Close reel player" onClick={closePlayer}><X size={17} /></button>
              </div> : <button ref={offset === 0 ? playerToggle : undefined} className="reel-poster" data-dark-poster={reel.darkPoster || undefined} type="button" aria-label={offset === 0 ? `Play ${reel.title}` : `Select ${reel.title}`} onClick={() => {
                if (offset === 0) {
                  setPlaying(true)
                  requestAnimationFrame(() => closeToggle.current?.focus())
                }
                else select(index)
              }}>
                <img key={reel.fileId} src={thumbnail(reel.fileId)} alt="" loading="lazy" decoding="async" width="360" height="640" onError={event => { event.currentTarget.hidden = true }} />
                <span className="reel-shade" aria-hidden="true" />
                <span className="reel-play">{offset === 0 ? <Play size={25} fill="currentColor" /> : offset < 0 ? <ArrowLeft size={19} /> : <ArrowRight size={19} />}</span>
                <span className="reel-name">{reel.title}</span>
              </button>}
            </article>
          })}
        </div>
        <div className="reel-footer">
          <span className="reel-status" aria-live="polite">{active + 1} of {reels.length}</span>
          <div className="reel-pagination" role="group" aria-label="Choose a reel">
            {reels.map((reel, index) => <button key={reel.fileId} type="button" aria-label={`Show ${reel.title}`} aria-pressed={index === active} onClick={() => select(index)}><span /></button>)}
          </div>
          <a className="text-link" href={driveUrl(current.fileId, 'view')} target="_blank" rel="noreferrer">Open in Drive <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </div>
  </section>
}

export function ReelJumpLink() {
  return reels.length ? <a className="text-link reel-jump" href="#reels">View reels <ArrowDown size={15} /></a> : null
}
