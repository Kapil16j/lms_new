
import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()

  // Domain redirect check - handle the old domain redirect first
  const hostname = request.headers.get('host')
 if (hostname === 'lms.ddegjustonline.ac.in') {
  console.log(`Redirecting from ${hostname} to https://lms.ddegjust.ac.in`)
  return NextResponse.redirect('https://lms.ddegjust.ac.in', 301)
}

  // Define routes you want to block during maintenance
  // const blockedRoutes = [
  //   '/', 
  //   '/dashboard',
  //   '/admin',
  //   '/login',
  //   // Add more routes as needed
  // ]

   const blockedRoutes = ['']

  // Define routes that should remain accessible during maintenance
  // const allowedRoutes = [
  //   '/maintenance',
  //   '/api/health', // Keep health checks working
  //   '/_next', // Next.js assets
  //   '/favicon.ico',
  //   // Add other static assets or essential routes
  // ]
  const allowedRoutes = [
   '/'
  ]

  // Check if current path should be allowed first (takes precedence)
  const isAllowedRoute = allowedRoutes.some(route =>
    url.pathname.startsWith(route)
  )

  // If it's an allowed route, let it through
  if (isAllowedRoute) {
    return NextResponse.next()
  }

  // Check if current path should be blocked
  const isBlockedRoute = blockedRoutes.some(route => {
    if (route === '/' && url.pathname === '/') {
      return true
    }
    // For other routes, use startsWith (but not for root to avoid matching everything)
    if (route !== '/' && url.pathname.startsWith(route)) {
      return true
    }
    return false
  })

  // If it's a blocked route, redirect to maintenance
  if (isBlockedRoute) {
    url.pathname = '/maintenance'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}