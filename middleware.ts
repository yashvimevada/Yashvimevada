import { NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Protect admin routes
  if (pathname.startsWith('/admin')) {
    const sessionToken = request.cookies.get('better-auth.session_token')?.value

    if (!sessionToken) {
      const url = request.nextUrl.clone()
      url.pathname = '/sign-in'
      url.searchParams.set('from', pathname)
      return NextResponse.redirect(url)
    }

    // Check if user is admin (you'd verify the session here)
    // For now, we'll redirect to dashboard if not admin
  }

  // Protect dashboard routes
  if (pathname.startsWith('/dashboard')) {
    const sessionToken = request.cookies.get('better-auth.session_token')?.value

    if (!sessionToken) {
      const url = request.nextUrl.clone()
      url.pathname = '/sign-in'
      url.searchParams.set('from', pathname)
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*'],
}
