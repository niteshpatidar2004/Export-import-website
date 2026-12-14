import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Products from '../components/Products.jsx'
import Services from '../components/Services.jsx'
import { ContactCta } from '../components/Footer.jsx'
import { useTitle } from '../components/common.jsx'

export default function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <About />
      <Products />
      <Services />
      <ContactCta />
    </>
  )
}
