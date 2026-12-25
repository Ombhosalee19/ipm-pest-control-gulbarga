import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AreasMapSection } from './components/AreasMapSection'
import { CommercialSection } from './components/CommercialSection'
import { ContactSection } from './components/ContactSection'
import { EstimatorSection } from './components/EstimatorSection'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { GallerySection } from './components/GallerySection'
import { Hero } from './components/Hero'
import { MarqueeStrip } from './components/MarqueeStrip'
import { ScrollProgressRail } from './components/MotionPrimitives'
import { Navbar } from './components/Navbar'
import { ProcessSection } from './components/ProcessSection'
import { QuickActions } from './components/QuickActions'
import { ReputationSection } from './components/ReputationSection'
import { ServiceDrawer } from './components/ServiceDrawer'
import { ServicesSection } from './components/ServicesSection'
import { Toast } from './components/Toast'
import { PEST_SERVICES } from './data/services'
import type { PestService } from './data/services'

export function App() {
  const [selectedService, setSelectedService] = useState<PestService | null>(null)
  const [enquiryService, setEnquiryService] = useState<string>(PEST_SERVICES[0].title)
  const [enquiryLocality, setEnquiryLocality] = useState<string>('Shambhognlli, Kalaburagi')
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((message: string) => {
    setToastMessage(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
    }, 2600)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  const scrollToContact = useCallback((service?: string, locality?: string) => {
    if (service) setEnquiryService(service)
    if (locality) setEnquiryLocality(locality)
    const target = document.getElementById('contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F4EE] text-[#1C2621]">
        <ScrollProgressRail />
        <Navbar onEnquireClick={(service) => scrollToContact(service)} />

        <main>
          <Hero onEnquireClick={(service) => scrollToContact(service)} />
          <MarqueeStrip />
          <ServicesSection
            onSelectService={(service) => setSelectedService(service)}
            onEnquireService={(serviceTitle) => scrollToContact(serviceTitle)}
          />
          <CommercialSection
            onEnquireSector={(sectorLabel) => scrollToContact(sectorLabel)}
          />
          <EstimatorSection onCopySuccess={showToast} />
          <ProcessSection />
          <GallerySection />
          <ReputationSection />
          <AreasMapSection
            onSelectLocalityEnquire={(locality) => scrollToContact(undefined, locality)}
          />
          <FaqSection />
          <ContactSection
            selectedService={enquiryService}
            onServiceChange={setEnquiryService}
            selectedLocality={enquiryLocality}
            onLocalityChange={setEnquiryLocality}
            onCopySuccess={showToast}
          />
        </main>

        <Footer />
        <QuickActions onEnquireClick={() => scrollToContact()} />
        <ServiceDrawer
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onRequestQuote={(serviceTitle) => scrollToContact(serviceTitle)}
        />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  )
}

export default App
