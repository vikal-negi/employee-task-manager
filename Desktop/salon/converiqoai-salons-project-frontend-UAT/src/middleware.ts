import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Redirect /admin to /dashboard to prevent 404 errors
  if (pathname === '/admin' || pathname === '/admin/') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Student Portal vanity redirects
  if (pathname === '/student-portal' || pathname === '/student-portal/') {
    return NextResponse.redirect(new URL('/student-profile', request.url))
  }
  if (pathname.startsWith('/student-portal/')) {
    const sub = pathname.replace('/student-portal', '')
    const map: Record<string, string> = {
      '/dashboard': '/student-profile',
      '/fees': '/fee-management',
      '/fee-management': '/fee-management',
      '/profile': '/student-profile',
      '/student-profile': '/student-profile',
      // download center removed
      '/certificates': '/certificates',
      '/exams': '/examinations',
      '/examinations': '/examinations',
      '/learning': '/learning-resources',
      '/learning-resources': '/learning-resources',
    }
    const target = map[sub] || sub
    return NextResponse.redirect(new URL(target, request.url))
  }

  return NextResponse.next()
}

// Configure which routes to run middleware on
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