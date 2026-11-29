import { useEffect, useRef, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { projects } from '../data/projects'
import { slugify } from '../lib/slug'

const BASE_TITLE = 'Betelhem Tsega — Software Engineer'

function Back() {
  return (
    <Link className="lnk back nx" to={{ pathname: '/', hash: '#projects' }}>
      <span className="ar" aria-hidden="true">←</span>Back to Selected Work
    </Link>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="cs-row">
      <h2 className="lb">{label}</h2>
      <div>{children}</div>
    </div>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const p = projects.find((x) => slugify(x.title) === slug)
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!p) return
    document.title = `${p.title} — Betelhem Tsega`
    title.current?.focus({ preventScroll: true })
    return () => {
      document.title = BASE_TITLE
    }
  }, [p])

  if (!p) return <Navigate to="/" replace />

  return (
    <main className="in-case">
      <article className="case" id="case" aria-live="polite">
        <Back />
        <p className="cs-meta">{p.number} · {p.category}</p>
        <h1 className="cs-title" tabIndex={-1} ref={title}>{p.title}</h1>
        <Row label="Overview"><p className="cs-t big">{p.description}</p></Row>
        <Row label="My contribution"><p className="cs-t">{p.contribution}</p></Row>
        {p.recognition && <Row label="Recognition"><p className="cs-t">{p.recognition}</p></Row>}
        <Row label={p.stackLabel || 'Technologies'}>
          <div className="cs-t">
            <div className="tags">{p.technologies.map((k) => <span key={k}>{k}</span>)}</div>
          </div>
        </Row>
        <Row label="Links">
          <div className="links">
            {p.links.map((l) => (
              <a key={l.url} className="lnk" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
            ))}
          </div>
          {p.note && <p className="note">{p.note}</p>}
        </Row>
        <div className="cs-end"><Back /></div>
      </article>
    </main>
  )
}
