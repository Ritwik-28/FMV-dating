import HeroSection from '../components/HeroSection'
import StorySummary from '../components/StorySummary'
import InteractiveDemo from '../components/InteractiveDemo'
import FeedbackForm from '../components/FeedbackForm'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StorySummary />
      <InteractiveDemo />
      <FeedbackForm />
      <Footer />
    </main>
  )
}