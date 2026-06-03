import type { Metadata } from 'next'
import { BlogHero } from '@/components/blog/blog-hero'
import { BlogList } from '@/components/blog/blog-list'
import { CTASection } from '@/components/sections/cta-section'

export const metadata: Metadata = {
  title: 'Blog | AS Events',
  description: 'Read our latest articles on event planning, wedding trends, and celebration tips.',
}

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogList />
      <CTASection />
    </>
  )
}
