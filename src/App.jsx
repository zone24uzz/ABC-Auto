import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import QuickSelection from './components/QuickSelection'
import Catalog from './components/Catalog'
import CategoryCards from './components/CategoryCards'
import PromoBanner from './components/PromoBanner'
import SpecialOffers from './components/SpecialOffers'
import LoanCalculator from './components/LoanCalculator'
import PartnerBanks from './components/PartnerBanks'
import TrustBadges from './components/TrustBadges'
import Reviews from './components/Reviews'
import AboutSection from './components/AboutSection'
import BlogSection from './components/BlogSection'
import Footer from './components/Footer'
import Modals from './components/Modals'
import CatalogPage from './pages/CatalogPage'
import BrandPage from './pages/BrandPage'
import CarPage from './pages/CarPage'
import InsurancePage from './pages/InsurancePage'
import UsedCarsPage from './pages/UsedCarsPage'
import UsedCarDetailPage from './pages/UsedCarDetailPage'
import TaxiCreditPage from './pages/TaxiCreditPage'

const HomePage = () => (
  <div className="min-h-screen bg-white font-sans antialiased text-dark">
    <Header />
    <main>
      <Hero />
      <QuickSelection />
      <Catalog />
      <CategoryCards />
      <PromoBanner />
      <SpecialOffers />
      <LoanCalculator />
      <PartnerBanks />
      <TrustBadges />
      <Reviews />
      <AboutSection />
      <BlogSection />
    </main>
    <Footer />
    <Modals />
  </div>
)

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage />} />
      <Route path="/brand/:slug" element={<BrandPage />} />
      <Route path="/car/:id" element={<CarPage />} />
      <Route path="/insurance" element={<InsurancePage />} />
      <Route path="/used-cars" element={<UsedCarsPage />} />
      <Route path="/used-car/:id" element={<UsedCarDetailPage />} />
      <Route path="/taxi-credit" element={<TaxiCreditPage />} />
    </Routes>
  )
}

export default App
