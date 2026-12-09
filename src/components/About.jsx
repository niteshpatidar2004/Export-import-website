import Icon from './Icon.jsx'

const POINTS = [
  'Sourcing suited to your market',
  'Consistent quality expectations',
  'Smooth, dependable export process',
  'Responsive, professional service',
]

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__media reveal">
          <img className="about__main" src="/images/about-millets.jpg" alt="Bowls of Indian millets and grains" loading="lazy" />
          <img className="about__round" src="/images/about-incense.jpg" alt="Incense sticks, dhoop cones and holder" loading="lazy" />
          <img className="about__square" src="/images/about-packaging.jpg" alt="Kraft paper packaging products" loading="lazy" />
        </div>

        <div className="about__text reveal">
          <p className="eyebrow">About Our Company</p>
          <h2>About H&amp;A International LLP</h2>
          <p className="lead">
            H&amp;A International LLP is an export-focused company committed to connecting quality
            products with markets across the world.
          </p>
          <p>
            We aim to build strong and lasting business relationships by delivering reliable export
            solutions, maintaining professional standards, and understanding the evolving needs of
            our international customers.
          </p>
          <p>
            Our diverse product portfolio includes{' '}
            <strong>
              Foods, Incense Sticks, Health Care &amp; First-Aid, Beauty &amp; Personal Care,
              Packaging Products and others
            </strong>
            , catering to different industries and market requirements. We focus on sourcing
            suitable products, maintaining quality expectations, and providing a smooth and
            dependable experience throughout the export process.
          </p>
          <ul className="checklist">
            {POINTS.map(p => (
              <li key={p}><Icon name="check" />{p}</li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--navy">Partner With Us</a>
        </div>
      </div>
    </section>
  )
}
