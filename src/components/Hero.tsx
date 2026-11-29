import type { CSSProperties } from 'react'
import { RESUME, RESUME_NAME } from '../lib/resume'
export default function Hero() {
  return (
    <>
<section id="home" data-s>
 <div className="hero-main">
  <h1><span className="l" style={{ '--d': '0' } as CSSProperties}><span>Betelhem</span></span> <span className="l l2" style={{ '--d': '1' } as CSSProperties}><span>Tsega</span></span></h1>
  <p className="sig">Software Engineer · Frontend Developer · UI/UX Designer</p>
 </div>
 <div className="hb">
  <div>
   <p className="intro">I build web applications and practical digital products, from frontend experiences to backend services and AI integrations.</p>
   <div className="acts">
    <a className="btn" href="#projects">Explore My Work</a>
    <a className="btn res" href={RESUME} download={RESUME_NAME}>Download Resume</a>
    <a className="lnk" href={RESUME} target="_blank" rel="noopener noreferrer">View Resume</a>
    <a className="lnk nx" href="#contact">Get in Touch</a>
    <a className="lnk" href="https://github.com/betty1207" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a className="lnk" href="https://www.linkedin.com/in/betelhem-tsega-a92a4b300/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
   </div>
  </div>
  <div className="avail"><span className="dot"></span>Available for opportunities</div>
 </div>
</section>
    </>
  )
}
