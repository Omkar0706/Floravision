import Navbar from '../components/Navbar'
import HeroTrendingSection from '../components/HeroTrendingSection'
import TopSellingSection from '../components/TopSellingSection'
import CustomerReviews from '../components/CustomerReviews'
import O2Section from '../components/O2Section'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh' }}>
      <Navbar />
      <HeroTrendingSection />
      <TopSellingSection />
      <CustomerReviews />
      <O2Section />
      <Footer />
    </main>
  )
}