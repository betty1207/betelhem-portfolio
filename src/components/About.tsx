import { useEffect, useRef, useState } from 'react'
import { aboutParts } from '../data/about'

export default function About() {
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState([false, false, false])
  const box = useRef<HTMLDivElement>(null)
  const parts = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const els = parts.current.filter(Boolean) as HTMLElement[]
    const aio = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(els.indexOf(e.target as HTMLElement))),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    const rio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return
          const i = els.indexOf(e.target as HTMLElement)
          setSeen((s) => s.map((v, j) => (j === i ? true : v)))
          rio.unobserve(e.target)
        }),
      { threshold: 0.15 },
    )
    els.forEach((el) => {
      aio.observe(el)
      rio.observe(el)
    })
    let busy = false
    const update = () => {
      busy = false
      const b = box.current
      if (!b) return
      const r = b.getBoundingClientRect()
      const p = (innerHeight * 0.5 - r.top) / r.height
      b.style.setProperty('--p', String(Math.max(0, Math.min(1, p))))
    }
    const onScroll = () => {
      if (!busy) {
        busy = true
        requestAnimationFrame(update)
      }
    }
    addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      aio.disconnect()
      rio.disconnect()
      removeEventListener('scroll', onScroll)
    }
  }, [])

  const jump = (i: number) => {
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
    parts.current[i]?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  }

  return (
    <section id="about" data-s className="rv ab">
      <div className="prog">
        <div>
          <span className="pc" aria-hidden="true"><b id="pcur">0{active + 1}</b> / 03</span>
          <span className="tks" role="group" aria-label="About progress">
            {aboutParts.map((p, i) => (
              <button
                key={p.number}
                className={'tk' + (active === i ? ' on' : '')}
                aria-label={`Go to ${p.number} ${p.label}`}
                onClick={() => jump(i)}
              />
            ))}
          </span>
        </div>
      </div>
      <h2><span className="hl">Beyond</span> <span className="hl hl2">the <em>interface.</em></span></h2>
      <div className="parts" id="parts" ref={box}>
        {aboutParts.map((p, i) => (
          <article
            key={p.number}
            ref={(el) => {
              parts.current[i] = el
            }}
            className={`part p${i + 1}` + (active === i ? ' on' : '') + (seen[i] ? ' in' : '')}
            tabIndex={0}
            aria-label={`${p.number} ${p.label}`}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <div className="ph"><span className="pn">{p.number}</span><span className="pl">{p.label}</span><i className="pline" /></div>
            <div className="pb"><p>{p.text}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
