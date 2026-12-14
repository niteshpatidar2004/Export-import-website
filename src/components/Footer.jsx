import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { Brand } from './Header.jsx'
import { whatsappHref } from './common.jsx'
import { CONTACT, NAV_LINKS } from '../data/site.js'
import { PRODUCT_CATEGORIES, categoryPath } from '../data/products.js'

export function ContactCta() {
  return (
    <section className="cta" id="contact">
      <div className="container cta__inner reveal">
        <div>
          <p className="eyebrow">Let’s Work Together</p>
          <h2>Looking for a trusted export partner?</h2>
          <p>Tell us the product, quantity and destination, and we’ll get back to you with availability and a quotation.</p>
        </div>
        <div className="cta__actions">
          <a className="btn btn--navy" href={`mailto:${CONTACT.email}?subject=Export%20Enquiry`}>Email Your Enquiry</a>
          <a className="btn btn--outline btn--whatsapp" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Brand light />
          <p>An export-focused company connecting quality Indian products with markets across the world.</p>
          <p className="footer__motto">Your Partner in Global Trade</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {NAV_LINKS.map(l => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h4>Products</h4>
          <ul>
            {PRODUCT_CATEGORIES.map(c => <li key={c.id}><Link to={categoryPath(c)}>{c.name}</Link></li>)}
          </ul>
        </div>

        <div>
          <h4>Get in Touch</h4>
          <ul className="footer__contact">
            <li>
              <Icon name="pin" />
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`} target="_blank" rel="noopener noreferrer">
                {CONTACT.address}
              </a>
            </li>
            <li><Icon name="phone" /><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
            <li><Icon name="mail" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} H&amp;A International LLP. All rights reserved.</p>
          <p><a href="/credits.html">Image credits</a></p>
        </div>
      </div>
    </footer>
  )
}
