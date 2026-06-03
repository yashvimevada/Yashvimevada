import type { Metadata } from 'next'
import { ServicesHero } from '@/components/services/services-hero'
import { ServicesList } from '@/components/services/services-list'
import { CTASection } from '@/components/sections/cta-section'

export const metadata: Metadata = {
  title: 'Our Services | AS Events',
  description: 'Explore our comprehensive event management services including weddings, corporate events, destination celebrations, and more.',
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <CTASection />
    </>
  )
}
