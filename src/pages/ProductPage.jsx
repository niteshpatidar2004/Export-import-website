import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import { Breadcrumbs, ProductCard, useTitle, whatsappHref, productWhatsappMessage } from '../components/common.jsx'
import { categoryPath, findCategory, findProduct, productPath } from '../data/products.js'
import { CONTACT, VALUES } from '../data/site.js'
import NotFound from './NotFound.jsx'

function faqs(item, cat) {
  const packs = cat.packing.map(p => p[0]).filter(p => p !== 'Custom requirement')
  return [
    {
      q: `Do you export ${item.name} internationally?`,
      a: `Yes. We supply ${item.name} from India to buyers in international markets. Share your destination country and we will confirm availability, shipping options and a quotation.`,
    },
    {
      q: `Can you supply bulk quantities of ${item.name}?`,
      a: 'Yes. We handle bulk orders packed for container shipment. Tell us the quantity you need and your delivery schedule, and we will plan the order around it.',
    },
    {
      q: 'What packaging options are available?',
      a: `${packs.join(', ')}. Custom packing can be arranged as per your requirement.`,
    },
    {
      q: 'Can you source to my specification?',
      a: `Yes. As a sourcing agent, we can find ${item.name} that matches your grade, quality and packing specifications.`,
    },
    {
      q: 'How do I request a quotation?',
      a: `Fill in the enquiry form on this page and send it by email or WhatsApp, or write to us at ${CONTACT.email}. Include the product, quantity, packing and destination country.`,
    },
  ]
}

const SECTIONS = [
  ['overview', 'Overview'],
  ['details', 'Product details'],
  ['why', 'Why choose H&A International'],
  ['faq', 'FAQs'],
]

// /products/:categoryId/:slug: one product.
export default function ProductPage() {
  const { categoryId, slug } = useParams()
  const cat = findCategory(categoryId)
  const item = findProduct(categoryId, slug)
  useTitle(item ? `${item.name} Supplier & Exporter from India` : 'Page not found')
  if (!item) return <NotFound />

  const more = cat.items.filter(i => i.slug !== item.slug)
  const waHref = whatsappHref(productWhatsappMessage(item.name))

  return (
    <>
      {/* Top: title, actions and photo */}
      <section className="pd-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Home', to: '/' },
            { label: 'Products', to: '/products' },
            { label: cat.name, to: categoryPath(cat) },
            { label: item.name },
          ]} />
          <div className="pd-hero__grid">
            <div className="pd-hero__text">
              <p className="eyebrow">{item.name} supplier &amp; exporter in India</p>
              <h1>{item.name}</h1>
              <p className="pd-hero__lead">{item.desc}</p>
              <div className="pd-facts">
                <div className="pd-fact">
                  <span className="pd-fact__icon"><Icon name="shield" /></span>
                  <div>
                    <small>Packing</small>
                    <ul className="pd-fact__tags">
                      {cat.packing.slice(0, 3).map(p => <li key={p[0]}>{p[0]}</li>)}
                      <li className="is-gold">Custom packing</li>
                    </ul>
                  </div>
                </div>
                <div className="pd-fact">
                  <span className="pd-fact__icon"><Icon name="ship" /></span>
                  <div>
                    <small>Shipping</small>
                    <strong>20 ft &amp; 40 ft containers</strong>
                    <span>Exporting from India</span>
                  </div>
                </div>
              </div>
            </div>
            <figure className="pd-hero__media">
              <img src={item.img} alt={item.name} />
              <figcaption>{cat.name}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Body: content + sidebar */}
      <section className="section section--tight pd-body-section">
        <div className="container pd-body">
          <article className="pd-main">
            <nav className="pd-toc" aria-label="On this page">
              <p>On this page</p>
              <ol>
                {SECTIONS.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
              </ol>
            </nav>

            <section id="overview">
              <h2>{item.name} supplier &amp; exporter from India</h2>
              <p>{item.about}</p>
              <p>
                <strong>H&amp;A International LLP</strong> supplies {item.name} to {cat.audience}. We work with
                trusted suppliers across India and coordinate quality checks, packing and export documentation,
                so you receive a consistent product, on schedule.
              </p>
            </section>

            <section id="details">
              <h2>Product details</h2>
              <table className="pd-table">
                <tbody>
                  <tr><th scope="row">Product</th><td>{item.name}</td></tr>
                  <tr><th scope="row">Category</th><td>{cat.name}</td></tr>
                  {item.specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
                  <tr><th scope="row">Origin</th><td>India</td></tr>
                  <tr><th scope="row">Quality</th><td>As per buyer’s specification</td></tr>
                </tbody>
              </table>
            </section>

            <section id="why">
              <h2>Why choose H&amp;A International</h2>
              <div className="pd-values">
                {VALUES.map(v => (
                  <div className="pd-value" key={v.title}>
                    <span className="value__icon"><Icon name={v.icon} /></span>
                    <div><h3>{v.title}</h3><p>{v.text}</p></div>
                  </div>
                ))}
              </div>
            </section>

            <section id="faq">
              <h2>FAQs</h2>
              <div className="faq">
                {faqs(item, cat).map((f, i) => (
                  <details key={f.q} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="pd-aside">
            <div className="pd-help">
              <h2>Have questions about {item.name}?</h2>
              <p>Talk to our export team about specifications, packing and pricing.</p>
              <ul>
                <li><Icon name="phone" /><a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a></li>
                <li><Icon name="mail" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              </ul>
              <a href="#contact" className="btn btn--gold">Send an enquiry</a>
              <a href={waHref} className="btn btn--ghost btn--whatsapp" target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" /> WhatsApp
              </a>
            </div>
            <div className="pd-siblings">
              <p>{cat.name}</p>
              <ul>
                {cat.items.map(i => (
                  <li key={i.slug}>
                    <Link to={productPath(i)} className={i.slug === item.slug ? 'is-active' : undefined}
                      aria-current={i.slug === item.slug ? 'page' : undefined}>
                      <img src={i.img} alt="" />{i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* More from this category */}
      {more.length > 0 && (
        <section className="section section--tight pd-more">
          <div className="container">
            <header className="cat-section__head reveal">
              <div>
                <p className="eyebrow">You may also need</p>
                <h2>More {cat.name.toLowerCase()} from H&amp;A International</h2>
              </div>
              <Link to={categoryPath(cat)} className="btn btn--outline btn--sm">All {cat.name} <Icon name="arrow" /></Link>
            </header>
            <div className="prod-grid prod-grid--4">
              {more.slice(0, 4).map(i => <ProductCard key={i.slug} item={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry form */}
      <section className="section pd-quote" id="contact">
        <div className="container pd-quote__grid">
          <div className="reveal">
            <p className="eyebrow">Bulk &amp; export enquiries</p>
            <h2>Get a quote for {item.name}</h2>
            <p>Fill in your details and send them by email or WhatsApp. Our team will reply with availability and a quotation.</p>
            <ul className="pd-checks">
              <li><Icon name="check" />Bulk and container quantities</li>
              <li><Icon name="check" />Custom packing on request</li>
              <li><Icon name="check" />Sourcing to your specification</li>
            </ul>
          </div>
          <div className="reveal"><QuoteForm key={item.slug} product={item.name} /></div>
        </div>
      </section>
    </>
  )
}
