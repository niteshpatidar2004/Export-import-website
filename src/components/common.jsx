import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { CONTACT } from '../data/site.js'
import { productPath } from '../data/products.js'

const SITE = 'H&A International LLP'

// Set the browser tab title for a page.
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Exporter of Seeds, Millets, Herbal Powders, Incense & More from India`
  }, [title])
}

export const whatsappHref = (message = CONTACT.whatsappMessage) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`

export const productWhatsappMessage = name =>
  `Hello H&A International, I am interested in ${name}. Please share more details.`

export function Breadcrumbs({ items, light = false }) {
  return (
    <nav className={`crumbs${light ? ' crumbs--light' : ''}`} aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => (
          <li key={c.label}>
            {c.to && i < items.length - 1 ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

// Product card: the whole card links to the product's page.
export function ProductCard({ item }) {
  return (
    <article className="prod reveal">
      <div className="prod__img"><img src={item.img} alt="" loading="lazy" /></div>
      <div className="prod__body">
        <h3><Link to={productPath(item)} className="prod__link">{item.name}</Link></h3>
        <p>{item.desc}</p>
        <span className="prod__cta" aria-hidden="true">View details <Icon name="arrow" /></span>
      </div>
    </article>
  )
}

// Dark banner at the top of inner pages.
export function PageHero({ crumbs, eyebrow, title, lead, image, children }) {
  return (
    <section className={`page-hero${image ? ' page-hero--image' : ''}`}>
      {image && <div className="page-hero__bg" style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />}
      <div className="container page-hero__inner">
        <Breadcrumbs items={crumbs} light />
        {eyebrow && <p className="eyebrow eyebrow--light">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}
