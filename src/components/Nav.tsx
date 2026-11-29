import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { RESUME, RESUME_NAME } from '../lib/resume'

const NAV = [
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['projects', 'Work'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['contact', 'Contact'],
] as const

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [hide, setHide] = useState(false)
  const nl = useRef<HTMLElement>(null)
  const ind = useRef<HTMLSpanElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const openRef = useRef(open)
  const prevOpen = useRef(open)
  openRef.current = open

  const place = () => {
    const a = nl.current?.querySelector<HTMLAnchorElement>('a.on')
    const i = ind.current
    if (!i) return
    if (!a) {
      i.style.opacity = '0'
      return
    }
    i.style.opacity = '1'
    i.style.left = a.offsetLeft + 16 + 'px'
    i.style.width = a.offsetWidth - 32 + 'px'
  }

  useLayoutEffect(place, [active])

  useEffect(() => {
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [])

  // Active section (animated indicator)
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    document.querySelectorAll('[data-s]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const y = scrollY
      setHide(y > last && y > 400 && !openRef.current)
      last = y
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // Full-screen menu: scroll lock, focus handling, Escape
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (prevOpen.current !== open) (open ? closeBtn : burger).current?.focus()
    prevOpen.current = open
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && openRef.current && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className={'nav' + (hide ? ' hide' : '')} id="nav" onFocus={() => setHide(false)}>
        <a className="wm" href="#home"><img src="/bt-logo.png" alt="BT Logo" /> Betelhem Tsega</a>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <nav className="nl" id="nl" aria-label="Sections" ref={nl}>
            <span className="ind" id="ind" ref={ind} />
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} data-t={id} className={active === id ? 'on' : undefined}>{label}</a>
            ))}
            <a href={RESUME} download={RESUME_NAME}>Resume</a>
          </nav>
          <a className="navav" href="#contact"><span className="dot" />Available for opportunities</a>
          <button
            className="burger"
            id="open"
            ref={burger}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
          >
            <i /><i />
          </button>
        </div>
      </header>

      <div className={'menu' + (open ? ' open' : '')} id="menu" role="dialog" aria-label="Navigation menu" aria-modal="true">
        <button className="close" id="close" ref={closeBtn} aria-label="Close menu" onClick={() => setOpen(false)}>&times;</button>
        <nav id="mnav" aria-label="Mobile" onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
          {NAV.map(([id, label], i) => (
            <a key={id} className="big" style={{ '--i': i } as CSSProperties} href={`#${id}`}>
              <span className="mn">0{i + 1}</span><span className="mt">{label}</span><span className="ma" aria-hidden="true">→</span>
            </a>
          ))}
          <a className="big" style={{ '--i': 6 } as CSSProperties} href={RESUME} download={RESUME_NAME}>
            <span className="mn">08</span><span className="mt">Resume</span><span className="ma" aria-hidden="true">→</span>
          </a>
        </nav>
        <div className="social">
          <a href="https://github.com/betty1207" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/betelhem-tsega-a92a4b300/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:bettygatse8@gmail.com">Email</a>
        </div>
      </div>
    </>
  )
}
