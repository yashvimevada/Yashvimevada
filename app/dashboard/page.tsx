'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Quote {
  id: number
  eventType: string
  eventDate: string
  status: string
  budget?: string
  quote?: number
}

interface Event {
  id: number
  title: string
  date: string
  location: string
  status: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const loadData = async () => {
      try {
        const session = await authClient.getSession()
        if (!session?.user) {
          router.push('/sign-in')
          return
        }

        setUser(session.user)

        // Fetch user's quotes
        const quotesRes = await fetch('/api/admin/quotes')
        if (quotesRes.ok) {
          const data = await quotesRes.json()
          setQuotes(data)
        }

        // Fetch user's events
        const eventsRes = await fetch('/api/admin/events')
        if (eventsRes.ok) {
          const data = await eventsRes.json()
          setEvents(data)
        }
      } catch (error) {
        console.error('Failed to load dashboard:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [router])

  const handleLogout = async () => {
    await authClient.signOut()
    router.push('/')
    router.refresh()
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-serif text-primary mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome, {user.name}</p>
          </div>
          <Button onClick={handleLogout} variant="outline" className="border-accent">
            Sign Out
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-accent bg-muted/50">
            <CardHeader>
              <CardTitle className="text-accent">Quote Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{quotes.length}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {quotes.filter((q) => q.status === 'pending').length} pending
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent bg-muted/50">
            <CardHeader>
              <CardTitle className="text-accent">Events</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary">{events.length}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {events.filter((e) => e.status === 'confirmed').length} confirmed
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent bg-muted/50">
            <CardHeader>
              <CardTitle className="text-accent">Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium text-foreground">{user.email}</p>
              <p className="text-xs text-muted-foreground mt-2">
                Role: <span className="capitalize">{user.role}</span>
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-serif text-primary mb-4">Your Quotes</h2>
            <div className="space-y-3">
              {quotes.length > 0 ? (
                quotes.map((quote) => (
                  <Card key={quote.id} className="border-accent">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{quote.eventType}</p>
                          <p className="text-sm text-muted-foreground">{quote.eventDate}</p>
                        </div>
                        <div className="text-right">
                          <p
                            className={`text-sm font-medium capitalize ${
                              quote.status === 'pending'
                                ? 'text-yellow-600'
                                : quote.status === 'quoted'
                                  ? 'text-blue-600'
                                  : quote.status === 'accepted'
                                    ? 'text-green-600'
                                    : 'text-red-600'
                            }`}
                          >
                            {quote.status}
                          </p>
                          {quote.quote && (
                            <p className="text-sm text-muted-foreground">${quote.quote}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground">No quotes yet</p>
              )}
            </div>
            <Link href="/#quote">
              <Button className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Request New Quote
              </Button>
            </Link>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-primary mb-4">Your Events</h2>
            <div className="space-y-3">
              {events.length > 0 ? (
                events.map((event) => (
                  <Card key={event.id} className="border-accent">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{event.title}</p>
                          <p className="text-sm text-muted-foreground">{event.location}</p>
                        </div>
                        <div className="text-right">
                          <p
                            className={`text-sm font-medium capitalize ${
                              event.status === 'confirmed'
                                ? 'text-green-600'
                                : event.status === 'pending'
                                  ? 'text-yellow-600'
                                  : 'text-red-600'
                            }`}
                          >
                            {event.status}
                          </p>
                          <p className="text-sm text-muted-foreground">{event.date}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground">No events yet</p>
              )}
            </div>
          </div>
        </div>

        {user.role === 'admin' && (
          <div className="mt-12 pt-8 border-t border-accent">
            <h2 className="text-2xl font-serif text-primary mb-4">Admin Panel</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/admin">
                <Button variant="outline" className="w-full border-accent">
                  Dashboard
                </Button>
              </Link>
              <Link href="/admin/quotes">
                <Button variant="outline" className="w-full border-accent">
                  Manage Quotes
                </Button>
              </Link>
              <Link href="/admin/events">
                <Button variant="outline" className="w-full border-accent">
                  Manage Events
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
