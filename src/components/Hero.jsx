import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { PRODUCT_CATEGORIES, categoryPath } from '../data/products.js'
import { VALUES } from '../data/site.js'

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero__bg" role="img" aria-label="Container ship at a port terminal" />
        <div className="container hero__content">
          <p className="eyebrow eyebrow--light">H&amp;A International LLP · India</p>
          <h1>
            Connecting Global Markets Through <em>Quality</em> and <em>Trust</em>
          </h1>
          <p className="hero__lead">
            We export carefully sourced Indian products, from seeds, millets and herbal powders to
            incense, hygiene care and packaging, with reliable service and timely delivery.
          </p>
          <div className="hero__actions">
            <Link to="/products" className="btn btn--gold">Explore Products</Link>
            <a href="#contact" className="btn btn--ghost">Send an Enquiry</a>
          </div>
          <ul className="hero__chips" aria-label="Product categories">
            {PRODUCT_CATEGORIES.map(c => <li key={c.id}><Link to={categoryPath(c)}>{c.name}</Link></li>)}
          </ul>
        </div>
      </section>

      <section className="values" aria-label="Why work with us">
        <div className="container values__grid">
          {VALUES.map(v => (
            <div className="value" key={v.title}>
              <span className="value__icon"><Icon name={v.icon} /></span>
              <div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
