import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { ContactCta } from '../components/Footer.jsx'
import { PageHero, ProductCard, useTitle } from '../components/common.jsx'
import { PRODUCT_CATEGORIES, categoryPath } from '../data/products.js'

// /products: every category with its products.
export default function ProductsPage() {
  useTitle('Our Products')
  const total = PRODUCT_CATEGORIES.reduce((n, c) => n + c.items.length, 0)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
        eyebrow="Our Product Range"
        title={<>{total}+ quality products, <em>one trusted</em> export partner.</>}
        lead="From seeds, millets and herbal powders to incense, hygiene care and packaging, we source carefully across India and export with reliable service and timely delivery."
      >
        <ul className="jump-chips" aria-label="Jump to a category">
          {PRODUCT_CATEGORIES.map(c => (
            <li key={c.id}><a href={`#${c.id}`}>{c.name} <span>{c.items.length}</span></a></li>
          ))}
        </ul>
      </PageHero>

      {PRODUCT_CATEGORIES.map(cat => (
        <section className="section cat-section" id={cat.id} key={cat.id}>
          <div className="container">
            <header className="cat-section__head reveal">
              <img src={cat.cover} alt="" className="cat-section__thumb" />
              <div>
                <h2>{cat.name}</h2>
                <p>{cat.blurb}</p>
              </div>
              <Link to={categoryPath(cat)} className="btn btn--outline btn--sm">
                View {cat.name} <Icon name="arrow" />
              </Link>
            </header>
            <div className="prod-grid prod-grid--4">
              {cat.items.map(item => <ProductCard key={item.slug} item={item} />)}
            </div>
          </div>
        </section>
      ))}

      <ContactCta />
    </>
  )
}
