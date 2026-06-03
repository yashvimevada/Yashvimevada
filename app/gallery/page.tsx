import type { Metadata } from 'next'
import { GalleryHero } from '@/components/gallery/gallery-hero'
import { GalleryContent } from '@/components/gallery/gallery-content'
import { CTASection } from '@/components/sections/cta-section'

export const metadata: Metadata = {
  title: 'Gallery | AS Events',
  description: 'Browse our stunning collection of event photos and videos showcasing luxury celebrations.',
}

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <GalleryContent />
      <CTASection />
    </>
  )
}
