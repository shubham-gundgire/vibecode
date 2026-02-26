import HeroSection     from '@/components/HeroSection'
import CardsCarousel   from '@/components/CardsCarousel'
import ContactSection  from '@/components/ContactSection'
import Footer          from '@/components/Footer'

export default function Home() {
  return (
    <>
      {/* Footer sits fixed behind everything at z-index: 0 */}
      <Footer />

      {/*
        Main content: z-index 2, solid section backgrounds cover the footer.
        Once ContactSection tilts away, the red footer is revealed beneath.
      */}
      <main style={{ position: 'relative', zIndex: 2, pointerEvents: 'none' }}>
        <HeroSection />
        <CardsCarousel />
        <ContactSection />
      </main>
    </>
  )
}
