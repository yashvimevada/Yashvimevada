'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  Plane, 
  Building2, 
  Rocket, 
  LayoutGrid, 
  Cake, 
  Gift, 
  Music 
} from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Heart,
    title: 'Wedding Planning',
    description: 'Exquisite wedding experiences tailored to your unique love story with meticulous attention to detail.',
  },
  {
    icon: Plane,
    title: 'Destination Weddings',
    description: 'Transform your dream location into the perfect wedding venue with our global expertise.',
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description: 'Professional corporate gatherings that reflect your brand excellence and leave lasting impressions.',
  },
  {
    icon: Rocket,
    title: 'Product Launches',
    description: 'Create buzz-worthy product launch events that captivate audiences and drive engagement.',
  },
  {
    icon: LayoutGrid,
    title: 'Exhibitions',
    description: 'Immersive exhibition experiences that showcase your vision with stunning visual impact.',
  },
  {
    icon: Cake,
    title: 'Birthday Celebrations',
    description: 'Unforgettable birthday parties from intimate gatherings to grand milestone celebrations.',
  },
  {
    icon: Gift,
    title: 'Anniversary Events',
    description: 'Celebrate love milestones with elegant anniversary events that honor your journey.',
  },
  {
    icon: Music,
    title: 'Entertainment Management',
    description: 'World-class entertainment coordination featuring top performers and spectacular productions.',
  },
]

export function Services() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">What We Offer</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-4 mb-6 text-balance">
            Our Premium <span className="text-gold-gradient">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From intimate gatherings to grand celebrations, we bring your vision to life 
            with creativity, precision, and an unwavering commitment to excellence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href="/services" className="block group h-full">
                <div className="h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group-hover:bg-card/80">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
