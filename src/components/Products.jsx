import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { PRODUCT_CATEGORIES, categoryPath, productPath } from '../data/products.js'

function CategoryCard({ cat }) {
  const to = categoryPath(cat)
  return (
    <article className="cat reveal">
      <Link to={to} className="cat__media" aria-label={`View ${cat.name} products`}>
        <img src={cat.cover} alt="" loading="lazy" />
        <span className="cat__count">{cat.items.length} products</span>
      </Link>
      <div className="cat__body">
        <h3><Link to={to}>{cat.name}</Link></h3>
        <p>{cat.blurb}</p>
        <ul className="cat__list">
          {cat.items.map(item => (
            <li key={item.slug}>
              <Link to={productPath(item)}>
                <img src={item.img} alt="" loading="lazy" />
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Link to={to} className="cat__cta">
        View products <Icon name="arrow" />
      </Link>
    </article>
  )
}

export default function Products() {
  return (
    <section className="section products" id="products">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">Our Product Range</p>
          <h2>What We Export</h2>
          <p>Explore our range of products for international markets. Select a category or product to see full details.</p>
        </header>
        <div className="cat-grid">
          {PRODUCT_CATEGORIES.map(cat => <CategoryCard key={cat.id} cat={cat} />)}
        </div>
        <div className="products__all reveal">
          <Link to="/products" className="btn btn--navy">View all products <Icon name="arrow" /></Link>
        </div>
      </div>
    </section>
  )
}
