import { useState } from 'react'
import Icon from './Icon.jsx'
import ProductModal from './ProductModal.jsx'
import { PRODUCT_CATEGORIES } from '../data/products.js'

function CategoryCard({ cat, onOpen }) {
  return (
    <article className="cat reveal">
      <button className="cat__media" onClick={() => onOpen(cat)} aria-label={`View ${cat.name} products`}>
        <img src={cat.cover} alt="" loading="lazy" />
        <span className="cat__count">{cat.items.length} products</span>
      </button>
      <div className="cat__body">
        <h3>{cat.name}</h3>
        <p>{cat.blurb}</p>
        <ul className="cat__list">
          {cat.items.map(item => (
            <li key={item.name}>
              <img src={item.img} alt="" loading="lazy" />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
      <button className="cat__cta" onClick={() => onOpen(cat)}>
        View products <Icon name="arrow" />
      </button>
    </article>
  )
}

export default function Products() {
  const [active, setActive] = useState(null)

  return (
    <section className="section products" id="products">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">Our Product Range</p>
          <h2>What We Export</h2>
          <p>Explore our range of products for international markets. Select a category to see every product we supply.</p>
        </header>
        <div className="cat-grid">
          {PRODUCT_CATEGORIES.map(cat => (
            <CategoryCard key={cat.id} cat={cat} onOpen={setActive} />
          ))}
        </div>
      </div>
      {active && <ProductModal cat={active} onClose={() => setActive(null)} />}
    </section>
  )
}
