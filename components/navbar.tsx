'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuoteModal } from '@/hooks/use-quote-modal'
import { authClient } from '@/lib/auth-client'
import { useAuthModal } from '@/hooks/use-auth-modal'
import { useRouter } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [isLoadingAuth, setIsLoadingAuth] = useState(true)
  const { openModal } = useQuoteModal()
  const { open: openAuthModal } = useAuthModal()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const loadUser = async () => {
      try {
        const session = await authClient.getSession()
        setUser(session?.user || null)
      } catch (error) {
        console.error('Failed to load session:', error)
      } finally {
        setIsLoadingAuth(false)
      }
    }
    loadUser()
  }, [])

  const handleLogout = async () => {
    await authClient.signOut()
    setUser(null)
    router.push('/')
    router.refresh()
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-serif font-bold text-gold-gradient">
              AS Events
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            {!isLoadingAuth && (
              <>
                {user ? (
                  <>
                    <Link href="/dashboard">
                      <Button
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary/10 font-semibold"
                      >
                        Dashboard
                      </Button>
                    </Link>
                    <Button
                      onClick={handleLogout}
                      variant="ghost"
                      className="text-foreground hover:text-primary"
                      size="sm"
                    >
                      <LogOut size={18} />
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      onClick={() => openAuthModal('sign-in')}
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary/10 font-semibold"
                    >
                      Sign In
                    </Button>
                    <Button
                      onClick={openModal}
                      className="bg-primary text-primary-foreground hover:bg-gold-light font-semibold px-6"
                    >
                      Get Free Quote
                    </Button>
                  </>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-foreground/80 hover:text-primary transition-colors py-2 border-b border-border/30"
                >
                  {link.label}
                </Link>
              ))}
              {!isLoadingAuth && (
                <>
                  {user ? (
                    <>
                      <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button variant="outline" className="w-full border-primary text-primary mt-4">
                          Dashboard
                        </Button>
                      </Link>
                      <Button
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          handleLogout()
                        }}
                        variant="ghost"
                        className="text-foreground hover:text-primary w-full"
                      >
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          openAuthModal('sign-in')
                        }}
                        variant="outline"
                        className="w-full border-primary text-primary mt-4"
                      >
                        Sign In
                      </Button>
                      <Button
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          openModal()
                        }}
                        className="bg-primary text-primary-foreground hover:bg-gold-light font-semibold"
                      >
                        Get Free Quote
                      </Button>
                    </>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
