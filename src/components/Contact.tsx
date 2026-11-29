import type { CSSProperties } from 'react'
import { RESUME, RESUME_NAME } from '../lib/resume'
export default function Contact() {
  return (
    <>
<section id="contact" data-s className="rv ct">
 <div>
  <h2>Have an interesting problem to solve? Let’s talk.</h2>
  <p className="mu ctp">I’m open to software engineering opportunities, collaborations, and projects where I can contribute and grow.</p>
 </div>
 <div className="ctr2">
  <a className="mail" href="mailto:bettygatse8@gmail.com">bettygatse8@gmail.com <span className="ar" aria-hidden="true">↗</span></a>
  <div className="soc2">
   <a className="lnk" href="https://www.linkedin.com/in/betelhem-tsega-a92a4b300/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
   <a className="lnk" href="https://github.com/betty1207" target="_blank" rel="noopener noreferrer">GitHub</a>
   <a className="lnk" href="https://t.me/omnia_sugit" target="_blank" rel="noopener noreferrer">Telegram</a>
   <a className="lnk res" href={RESUME} download={RESUME_NAME}>Download Resume</a>
    <a className="lnk" href={RESUME} target="_blank" rel="noopener noreferrer">View Resume</a>
  </div>
 </div>
</section>
    </>
  )
}
