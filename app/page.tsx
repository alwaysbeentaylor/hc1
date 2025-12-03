import Navigation from './components/Navigation'
import Hero from './components/Hero'
import ServiceCards from './components/ServiceCards'
import USP from './components/USP'
import PortfolioGrid from './components/PortfolioGrid'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <ServiceCards />
      <USP />
      <PortfolioGrid />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  )
}


