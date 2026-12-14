import Icon from './Icon.jsx'
import { CONTACT } from '../data/site.js'

// Enquiry form. The site has no server, so each button opens an app with the
// enquiry filled in, ready to send:
//   Email    → the visitor's email app, addressed to CONTACT.email
//   WhatsApp → a WhatsApp chat with CONTACT.whatsapp
export default function QuoteForm({ product = '' }) {
  const onSubmit = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = k => (f.get(k) || '').toString().trim()

    const lines = [
      `Enquiry from ${window.location.host}`,
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      get('phone') && `Phone: ${get('phone')}`,
      get('product') && `Product: ${get('product')}`,
      get('message'),
    ].filter(Boolean)
    const text = lines.join('\n')

    if (e.nativeEvent.submitter?.value === 'whatsapp') {
      window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    } else {
      const subject = `Enquiry: ${get('product') || 'Export products'}`
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
    }
  }

  return (
    <form className="quote-form" onSubmit={onSubmit}>
      <div className="quote-form__row">
        <label>Full name *<input name="name" required autoComplete="name" /></label>
        <label>Email *<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="quote-form__row">
        <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="+91 …" /></label>
        <label>Product of interest<input name="product" defaultValue={product} /></label>
      </div>
      <label>Message<textarea name="message" rows="4" placeholder="Quantity, packing, destination country and any other requirements" /></label>
      <div className="quote-form__actions">
        <button type="submit" value="email" className="btn btn--navy">
          <Icon name="mail" /> Send by Email
        </button>
        <button type="submit" value="whatsapp" className="btn btn--outline btn--whatsapp">
          <Icon name="whatsapp" /> Send on WhatsApp
        </button>
      </div>
      <p className="quote-form__note">Choose how to send: your email app or WhatsApp opens with these details filled in.</p>
    </form>
  )
}
