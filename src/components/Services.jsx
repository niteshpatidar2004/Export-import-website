import Icon from './Icon.jsx'
import { SERVICES } from '../data/site.js'

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <header className="section-head section-head--light reveal">
          <p className="eyebrow eyebrow--light">Global Exports &amp; Trade</p>
          <h2>What We Do</h2>
          <p>One partner for exporting, importing from India and sourcing to your specification.</p>
        </header>
        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <article className="svc reveal" key={s.title}>
              <span className="svc__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc__icon"><Icon name={s.icon} /></span>
              <h3>{s.title} {s.note && <small>{s.note}</small>}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
