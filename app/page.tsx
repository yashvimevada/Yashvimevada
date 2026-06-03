import { Hero } from '@/components/sections/hero'
import { Statistics } from '@/components/sections/statistics'
import { Services } from '@/components/sections/services'
import { FeaturedEvents } from '@/components/sections/featured-events'
import { WhyChooseUs } from '@/components/sections/why-choose-us'
import { Testimonials } from '@/components/sections/testimonials'
import { GalleryPreview } from '@/components/sections/gallery-preview'
import { Process } from '@/components/sections/process'
import { BlogPreview } from '@/components/sections/blog-preview'
import { CTASection } from '@/components/sections/cta-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statistics />
      <Services />
      <FeaturedEvents />
      <WhyChooseUs />
      <Testimonials />
      <GalleryPreview />
      <Process />
      <BlogPreview />
      <CTASection />
    </>
  )
}
