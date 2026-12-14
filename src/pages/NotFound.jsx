import { Link } from 'react-router-dom'
import { useTitle } from '../components/common.jsx'
import { ContactCta } from '../components/Footer.jsx'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <>
    <section className="section not-found">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>We couldn’t find that page</h1>
        <p>The page may have moved. Browse our full product range instead.</p>
        <div className="not-found__actions">
          <Link to="/products" className="btn btn--navy">View all products</Link>
          <Link to="/" className="btn btn--outline">Back to home</Link>
        </div>
      </div>
    </section>
    <ContactCta />
    </>
  )
}
