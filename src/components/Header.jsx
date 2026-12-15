import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../data/site.js'

export function Brand({ light = false }) {
  return (
    <Link to="/" className={`brand${light ? ' brand--light' : ''}`} aria-label="H&A International LLP home">
      <img className="brand__mark" src="/images/logo.png" alt="" width="72" height="72" />
      <span className="brand__text">
        <strong>H&amp;A International LLP</strong>
        <small>Import &amp; Export</small>
      </span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const onProducts = pathname.startsWith('/products')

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
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className={l.to === '/products' && onProducts ? 'is-active' : undefined}>
                {l.label}
              </Link>
            ))}
            {/* every page has a #contact section */}
            <Link to="#contact" className="btn btn--gold btn--sm nav__cta" onClick={() => setOpen(false)}>
              Get a Quote
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}
