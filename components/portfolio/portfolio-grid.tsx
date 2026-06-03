'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Calendar, Users, X, Search } from 'lucide-react'

const categories = ['All', 'Weddings', 'Corporate', 'Social', 'Destination']

const portfolioItems = [
  {
    id: 1,
    title: 'The Royal Garden Wedding',
    category: 'Weddings',
    location: 'Beverly Hills, CA',
    date: 'June 2024',
    guests: '250',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    description: 'A magnificent garden wedding featuring cascading florals, crystal chandeliers under the stars, and a five-course gourmet dining experience.',
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800',
      'https://images.unsplash.com/photo-1478146896981-b80fe463b330?q=80&w=800',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800',
    ],
  },
  {
    id: 2,
    title: 'Tech Summit 2024',
    category: 'Corporate',
    location: 'San Francisco, CA',
    date: 'March 2024',
    guests: '1,500',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
    description: 'A three-day technology summit featuring keynote speakers, interactive workshops, and networking events for industry leaders.',
    gallery: [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800',
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=800',
    ],
  },
  {
    id: 3,
    title: 'Maldives Destination Wedding',
    category: 'Destination',
    location: 'Maldives',
    date: 'February 2024',
    guests: '80',
    image: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=1200&auto=format&fit=crop',
    description: 'An intimate overwater ceremony in the Maldives with bespoke decor, traditional performances, and sunset cocktails.',
    gallery: [
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=800',
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800',
    ],
  },
  {
    id: 4,
    title: 'Golden Anniversary Gala',
    category: 'Social',
    location: 'New York, NY',
    date: 'January 2024',
    guests: '150',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
    description: 'A glamorous 50th anniversary celebration with live orchestra, memory displays, and an elegant formal dinner.',
    gallery: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800',
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800',
    ],
  },
  {
    id: 5,
    title: 'Luxury Brand Launch',
    category: 'Corporate',
    location: 'Miami, FL',
    date: 'December 2023',
    guests: '300',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=1200&auto=format&fit=crop',
    description: 'An exclusive product launch event featuring celebrity appearances, immersive brand experiences, and VIP reception.',
    gallery: [
      'https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=800',
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800',
      'https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=800',
    ],
  },
  {
    id: 6,
    title: 'Enchanted Forest Reception',
    category: 'Weddings',
    location: 'Napa Valley, CA',
    date: 'October 2023',
    guests: '180',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop',
    description: 'A whimsical forest-themed reception with fairy lights, moss installations, and farm-to-table cuisine.',
    gallery: [
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800',
      'https://images.unsplash.com/photo-1478146896981-b80fe463b330?q=80&w=800',
    ],
  },
  {
    id: 7,
    title: 'Tuscan Villa Wedding',
    category: 'Destination',
    location: 'Tuscany, Italy',
    date: 'September 2023',
    guests: '120',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop',
    description: 'A romantic Italian countryside wedding with vineyard ceremonies, traditional cuisine, and opera performances.',
    gallery: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800',
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=800',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800',
    ],
  },
  {
    id: 8,
    title: 'Sweet 16 Extravaganza',
    category: 'Social',
    location: 'Los Angeles, CA',
    date: 'August 2023',
    guests: '200',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop',
    description: 'A spectacular sweet sixteen party with custom LED installations, live DJ, and themed photo experiences.',
    gallery: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800',
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=800',
      'https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=800',
    ],
  },
]

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedEvent, setSelectedEvent] = useState<typeof portfolioItems[0] | null>(null)

  const filteredItems = portfolioItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-foreground hover:border-primary/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-12 pr-4 py-2.5 rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
                onClick={() => setSelectedEvent(item)}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="text-primary text-sm font-medium">{item.category}</span>
                <h3 className="text-xl font-semibold text-foreground mt-1 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 mt-2 text-muted-foreground">
                  <MapPin size={14} />
                  <span className="text-sm">{item.location}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No events found matching your criteria.</p>
          </div>
        )}

        {/* Event Detail Modal */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl shadow-2xl border border-border"
              >
                {/* Header Image */}
                <div className="relative aspect-video">
                  <Image
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    fill
                    className="object-cover"
                  />
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:bg-background transition-colors"
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-8">
                  <span className="text-primary text-sm font-medium">{selectedEvent.category}</span>
                  <h2 className="text-3xl font-serif font-bold text-foreground mt-2 mb-4">
                    {selectedEvent.title}
                  </h2>

                  <div className="flex flex-wrap gap-6 mb-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-primary" />
                      <span>{selectedEvent.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-primary" />
                      <span>{selectedEvent.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={18} className="text-primary" />
                      <span>{selectedEvent.guests} Guests</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-8">
                    {selectedEvent.description}
                  </p>

                  {/* Gallery */}
                  <h3 className="text-lg font-semibold text-foreground mb-4">Event Gallery</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {selectedEvent.gallery.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded-lg overflow-hidden">
                        <Image
                          src={img}
                          alt={`${selectedEvent.title} gallery ${i + 1}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
