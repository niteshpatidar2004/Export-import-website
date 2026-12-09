import { useEffect, useRef } from 'react'
import Icon from './Icon.jsx'
import { CONTACT } from '../data/site.js'

const enquiryHref = name =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${name}`)}&body=${encodeURIComponent(
    `Hello H&A International,\n\nI am interested in ${name}.\n\nQuantity:\nDestination country:\nPackaging requirements:\n\nThank you.`,
  )}`

export default function ProductModal({ cat, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    const prevFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector('.modal__close')?.focus()

    const onKey = e => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        // keep keyboard focus inside the dialog
        const els = panelRef.current.querySelectorAll('a[href], button')
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [onClose])

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="modalTitle" ref={panelRef}>
        <header className="modal__head">
          <div>
            <p className="eyebrow">Product Range</p>
            <h2 id="modalTitle">{cat.name}</h2>
            <p className="modal__blurb">{cat.blurb}</p>
          </div>
          <button className="modal__close" onClick={onClose} aria-label="Close">&times;</button>
        </header>
        <div className="prod-grid">
          {cat.items.map(item => (
            <article className="prod" key={item.name}>
              <div className="prod__img"><img src={item.img} alt={item.name} loading="lazy" /></div>
              <div className="prod__body">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
                <a className="prod__cta" href={enquiryHref(item.name)}>
                  Enquire now <Icon name="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
