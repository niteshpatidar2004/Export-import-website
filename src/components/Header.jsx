import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data/site.js'

export function Brand({ light = false }) {
  return (
    <a href="#top" className={`brand${light ? ' brand--light' : ''}`} aria-label="H&A International LLP home">
      <span className="brand__mark">H<span>&amp;</span>A</span>
      <span className="brand__text">
        <strong>H&amp;A International LLP</strong>
        <small>Import &amp; Export</small>
      </span>
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Brand />
          <button
            className={`nav-toggle${open ? ' is-open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
          <nav className={`nav${open ? ' is-open' : ''}`} id="nav">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <a href="#contact" className="btn btn--gold btn--sm nav__cta" onClick={() => setOpen(false)}>
              Get a Quote
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
