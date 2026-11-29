import type { CSSProperties } from 'react'
export default function Footer() {
  return (
    <>
<footer>
 <span>Betelhem Tsega · Software Engineer · © <span id="yr">{new Date().getFullYear()}</span></span>
 <div>
  <a href="https://github.com/betty1207" target="_blank" rel="noopener noreferrer">GitHub</a>
  <a href="https://www.linkedin.com/in/betelhem-tsega-a92a4b300/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
  <a href="mailto:bettygatse8@gmail.com">Email</a>
  <a href="#home">Back to top ↑</a>
 </div>
</footer>
    </>
  )
}
