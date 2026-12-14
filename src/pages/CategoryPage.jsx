import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { ContactCta } from '../components/Footer.jsx'
import { PageHero, ProductCard, useTitle, whatsappHref } from '../components/common.jsx'
import { PRODUCT_CATEGORIES, categoryPath, findCategory } from '../data/products.js'
import NotFound from './NotFound.jsx'

// /products/:categoryId: one category and its products.
export default function CategoryPage() {
  const { categoryId } = useParams()
  const cat = findCategory(categoryId)
  useTitle(cat ? `${cat.name} Exporter from India` : 'Page not found')
  if (!cat) return <NotFound />

  const others = PRODUCT_CATEGORIES.filter(c => c.id !== cat.id)

  return (
    <>
      <PageHero
        image={cat.cover}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: cat.name }]}
        eyebrow={`${cat.items.length} products · Exported from India`}
        title={cat.name}
        lead={cat.blurb}
      >
        <div className="page-hero__actions">
          <a href="#contact" className="btn btn--gold">Request a Quote <Icon name="arrow" /></a>
          <a href={whatsappHref(`Hello H&A International, I am interested in your ${cat.name}. Please share more details.`)}
            className="btn btn--ghost btn--whatsapp" target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="prod-grid prod-grid--4">
            {cat.items.map(item => <ProductCard key={item.slug} item={item} />)}
          </div>
        </div>
      </section>

      <section className="section section--tight other-cats">
        <div className="container">
          <h2 className="other-cats__title reveal">Explore other categories</h2>
          <div className="other-cats__grid">
            {others.map(c => (
              <Link key={c.id} to={categoryPath(c)} className="other-cat reveal">
                <img src={c.cover} alt="" loading="lazy" />
                <span>{c.name}</span>
                <small>{c.items.length} products</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  )
}
