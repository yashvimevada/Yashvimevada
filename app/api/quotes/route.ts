import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { quoteRequests } from '@/lib/db/schema'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      eventType,
      eventDate,
      guestCount,
      budget,
      location,
      name,
      email,
      phone,
      requirements,
    } = body

    // Validate required fields
    if (!eventType || !eventDate || !guestCount || !location || !name || !email || !phone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Insert into database
    const result = await db
      .insert(quoteRequests)
      .values({
        eventType,
        eventDate: new Date(eventDate),
        guestCount: parseInt(guestCount),
        budget,
        location,
        name,
        email,
        phone,
        requirements,
        status: 'pending',
      })
      .returning()

    // Send confirmation email
    await fetch(`${process.env.BETTER_AUTH_URL || 'http://localhost:3000'}/api/email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'quote-request',
        to: email,
        name,
        eventType,
      }),
    })

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('Quote request error:', error)
    return NextResponse.json(
      { error: 'Failed to submit quote request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const allQuotes = await db.select().from(quoteRequests).limit(50)
    return NextResponse.json(allQuotes)
  } catch (error) {
    console.error('Error fetching quotes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch quotes' },
      { status: 500 }
    )
  }
}
