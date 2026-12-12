
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PageMotion from '../components/PageMotion.jsx'

import HeroSection from './landing/HeroSection.jsx'
import StatsStrip from './landing/StatsStrip.jsx'
import HowItWorks from './landing/HowItWorks.jsx'
import ServicesGrid from './landing/ServicesGrid.jsx'
import WhyPlatform from './landing/WhyPlatform.jsx'
import TrackPreview from './landing/TrackPreview.jsx'
import CallToAction from './landing/CallToAction.jsx'

import './landing/landing.css'

export default function Landing() {
  return (
    <PageMotion>
      <Navbar />

      <main>
        <HeroSection />
        <StatsStrip />
        <HowItWorks />
        <ServicesGrid />
        <WhyPlatform />
        <TrackPreview />
        <CallToAction />
      </main>

      <Footer />
    </PageMotion>
  )
}
