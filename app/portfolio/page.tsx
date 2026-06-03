import type { Metadata } from 'next'
import { PortfolioHero } from '@/components/portfolio/portfolio-hero'
import { PortfolioGrid } from '@/components/portfolio/portfolio-grid'
import { CTASection } from '@/components/sections/cta-section'

export const metadata: Metadata = {
  title: 'Portfolio | AS Events',
  description: 'Explore our portfolio of luxury weddings, corporate events, and destination celebrations.',
}

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <PortfolioGrid />
      <CTASection />
    </>
  )
}
