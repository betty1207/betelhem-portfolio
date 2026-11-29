import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { alsoWorkedWith, categories, technologies } from '../data/technologies'
import { useMediaQuery } from '../hooks/useMediaQuery'

const pt = (a: number, r: number): [number, number] => [50 + r * Math.cos(a), 50 + r * Math.sin(a)]
const catAngle = (i: number) => ((-90 + i * 60) * Math.PI) / 180

export default function Expertise() {
  const mobile = useMediaQuery('(max-width:699px)')
  const R1 = mobile ? 43 : 39
  const R2 = mobile ? 28 : 22
  const RR = (n: number) => R2 + (n > 5 ? 3.5 : 0)
  const [cur, setCur] = useState(-1)
  const [label, setLabel] = useState('')
  const orb = useRef<HTMLDivElement>(null)
  const con = useRef<SVGLineElement>(null)

  const act = (i: number) => {
    setCur(i)
    if (i >= 0) setLabel(categories[i].name)
  }

  // Connector line from the active category toward the inner ring (re-drawn on every change)
  useEffect(() => {
    const l = con.current
    if (!l) return
    l.classList.remove('on')
    if (cur < 0) return
    const a = catAngle(cur)
    const p = pt(a, R1 - (mobile ? 9 : 6))
    const q = pt(a, RR(categories[cur].keys.length))
    void l.getBoundingClientRect()
    l.setAttribute('x1', String(p[0]))
    l.setAttribute('y1', String(p[1]))
    l.setAttribute('x2', String(q[0]))
    l.setAttribute('y2', String(q[1]))
    l.classList.add('on')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur, mobile])

  useEffect(() => {
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && !orb.current?.contains(e.target as Node)) setCur(-1)
    }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setCur(-1)
    document.addEventListener('pointerdown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('keydown', key)
    }
  }, [])

  return (
    <section id="expertise" data-s className="rv alt ex">
      <h2>Tools I use to bring ideas to life.</h2>
      <p className="hint"><span className="dot" />Hover or tap a category to explore.</p>
      <div
        className={'orb' + (cur >= 0 ? ' has' : '')}
        id="orb"
        ref={orb}
        onPointerLeave={(e) => e.pointerType === 'mouse' && act(-1)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && act(-1)}
      >
        <svg className="rings" viewBox="0 0 100 100" aria-hidden="true">
          <g className="spin"><circle cx="50" cy="50" r="47" /></g>
          <circle className="r0" cx="50" cy="50" r="9" />
          <circle className="r0" cx="50" cy="50" r="15" />
          <circle className="r1" cx="50" cy="50" r={R1} />
          <circle className="r2" cx="50" cy="50" r={cur >= 0 ? RR(categories[cur].keys.length) : R2} />
          <g id="nodes">
            {categories.map((c, i) => {
              const [x, y] = pt(catAngle(i), R1)
              return <circle key={c.name} cx={x} cy={y} r=".9" className={cur === i ? 'on' : undefined} />
            })}
          </g>
          <line id="con" ref={con} x1="50" y1="50" x2="50" y2="50" pathLength={1} />
        </svg>

        <div id="sets">
          {categories.map((c, i) => {
            const a = catAngle(i)
            const [fx, fy] = pt(a, R1)
            const n = c.keys.length
            return (
              <div
                key={c.name}
                className={'set' + (cur === i ? ' on' : '')}
                id={`set${i}`}
                role="group"
                aria-label={`${c.name} technologies`}
              >
                {c.keys.map((k, j) => {
                  const [x, y] = pt(a + ((2 * Math.PI) / n) * (j + 0.5), RR(n))
                  const t = technologies[k]
                  return (
                    <div
                      key={k}
                      className="item"
                      style={{ '--k': j, '--x': `${x}%`, '--y': `${y}%`, '--fx': `${fx}%`, '--fy': `${fy}%` } as CSSProperties}
                    >
                      <i><svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: t.svg }} /></i>
                      <span>{t.name}</span>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>

        <div className="core" aria-hidden="true" />
        <div className="ctr" id="ctr" aria-hidden="true">{label}</div>

        <div id="cats">
          {categories.map((c, i) => {
            const [x, y] = pt(catAngle(i), R1)
            return (
              <span
                key={c.name}
                className={'cat' + (cur === i ? ' on' : '')}
                tabIndex={0}
                role="button"
                aria-expanded={cur === i}
                aria-controls={`set${i}`}
                aria-label={`${c.name}: ${c.keys.map((k) => technologies[k].name).join(', ')}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onPointerEnter={(e) => e.pointerType === 'mouse' && act(i)}
                onFocus={() => act(i)}
                onClick={(e) => {
                  const pointerType = (e.nativeEvent as PointerEvent).pointerType
                  if (cur === i && pointerType && pointerType !== 'mouse') act(-1)
                  else act(i)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    act(i)
                  } else if (e.key === 'Escape') act(-1)
                }}
              >
                {c.name}
              </span>
            )
          })}
        </div>
      </div>

      <div className="extra" id="extra">
        <span className="al">Also worked with</span>
        <ul className="also">
          {alsoWorkedWith.map((x) => (
            <li key={x.name}>
              <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: x.svg }} />
              <span>{x.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
