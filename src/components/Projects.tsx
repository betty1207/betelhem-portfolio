import { Link } from 'react-router'
import Archive from './Archive'
import { projects } from '../data/projects'
import { slugify } from '../lib/slug'

export default function Projects() {
  return (
    <section id="projects" data-s className="rv">
      <h2>Selected Work.</h2>
      <div className="index" id="ledger">
        {projects.map((p) => (
          <Link
            key={p.title}
            className="row rv"
            to={`/${slugify(p.title)}`}
            aria-label={`View case study: ${p.title}`}
          >
            <span className="n">{p.number}</span>
            <span className="rc">{p.category}</span>
            <span className="rt">
              <b className="ttl">{p.title}</b>
              <span className="rd">{p.description}</span>
            </span>
            <span className="rk">
              {p.stackLabel && <em>{p.stackLabel}</em>}
              {p.technologies.map((k) => <span key={k}>{k}</span>)}
            </span>
            <span className="ra" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
      <Archive />
    </section>
  )
}
