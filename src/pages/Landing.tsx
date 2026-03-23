import Navbar from './landing/Navbar'
import Hero from './landing/Hero'
import LogoMarquee from './landing/LogoMarquee'
import Features from './landing/Features'
import Showcase from './landing/Showcase'
import FeaturesTabs from './landing/FeaturesTabs'
import UseCases from './landing/UseCases'
import FAQ from './landing/FAQ'
import CTA from './landing/CTA'
import Footer from './landing/Footer'

export default function Landing() {
  return (
    <div className="min-h-screen bg-(--color-bg)">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <Features />
      <Showcase />
      <FeaturesTabs />
      <UseCases />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  )
}
