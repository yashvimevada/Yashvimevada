'use client'

import { motion } from 'framer-motion'
import { Users, Lightbulb, Settings, Handshake } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Our dedicated team brings decades of combined experience in crafting memorable events across all scales and styles.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Concepts',
    description: 'We transform your vision into reality with innovative designs and unique themes that set your event apart.',
  },
  {
    icon: Settings,
    title: 'End-to-End Management',
    description: 'From initial concept to final execution, we handle every detail so you can enjoy your special moments stress-free.',
  },
  {
    icon: Handshake,
    title: 'Trusted Vendors',
    description: 'Our network of premium vendors ensures the highest quality services for catering, decor, entertainment, and more.',
  },
]

export function WhyChooseUs() {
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
          <span className="text-primary font-medium tracking-widest uppercase text-sm">Why AS Events</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-4 mb-6 text-balance">
            Why Choose <span className="text-gold-gradient">Us</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We don&apos;t just plan events, we create experiences that leave lasting impressions 
            and become cherished memories.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="p-8 rounded-2xl glass hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
