'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

const blogPosts = [
  {
    id: 1,
    title: '10 Trends Shaping Luxury Weddings in 2024',
    excerpt: 'Discover the latest trends in luxury wedding planning, from sustainable choices to immersive experiences.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
    date: 'March 15, 2024',
    category: 'Weddings',
  },
  {
    id: 2,
    title: 'Corporate Event Planning: A Complete Guide',
    excerpt: 'Everything you need to know about planning successful corporate events that leave lasting impressions.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
    date: 'March 10, 2024',
    category: 'Corporate',
  },
  {
    id: 3,
    title: 'Choosing the Perfect Destination Wedding Location',
    excerpt: 'Expert tips on selecting the ideal destination for your dream wedding abroad.',
    image: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=800&auto=format&fit=crop',
    date: 'March 5, 2024',
    category: 'Destination',
  },
]

export function BlogPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="text-primary font-medium tracking-widest uppercase text-sm">Blog</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-4 text-balance">
              Latest <span className="text-gold-gradient">Articles</span>
            </h2>
          </div>
          <Button asChild variant="outline" className="border-primary/50 text-foreground hover:bg-primary/10 gap-2 w-fit">
            <Link href="/blog">
              View All Posts
              <ArrowRight size={18} />
            </Link>
          </Button>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href="/blog">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-primary text-sm font-medium">{post.category}</span>
                  <span className="flex items-center gap-1.5 text-muted-foreground text-sm">
                    <Calendar size={14} />
                    {post.date}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 text-primary font-medium mt-4 group-hover:gap-3 transition-all">
                  Read More
                  <ArrowRight size={16} />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
