import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import LogoMarquee from './components/LogoMarquee'
import BentoFeatures from './components/BentoFeatures'
import FeaturesGrid from './components/FeaturesGrid'
import IntegrationsSection from './components/IntegrationsSection'
import PricingSection from './components/PricingSection'
import Testimonials from './components/Testimonials'
import CTAFooter from './components/CTAFooter'

export default function App() {
  return (
    <div style={{ background: '#07050F', minHeight: '100vh' }}>
      <Navbar />
      <HeroSection />
      <LogoMarquee />
      <BentoFeatures />
      <FeaturesGrid />
      <IntegrationsSection />
      <PricingSection />
      <Testimonials />
      <CTAFooter />
    </div>
  )
}
