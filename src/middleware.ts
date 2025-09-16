import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
  const currentUser = request.cookies.get('auth_session')?.value
  const { pathname } = request.nextUrl

  const isAuthPage = pathname.startsWith('/login')
 
  if (currentUser && isAuthPage) {
    // If the user is logged in and tries to access the login page, redirect them to the home page.
    return NextResponse.redirect(new URL('/', request.url))
  }
 
  if (!currentUser && !isAuthPage) {
    // If the user is not logged in and is trying to access a protected page, redirect them to the login page.
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname); // Keep track of the page they were trying to access.
    return NextResponse.redirect(loginUrl)
  }

  // Allow the request to proceed if none of the above conditions are met.
  return NextResponse.next()
}
 
export const config = {
  // Match all request paths except for the ones starting with:
  // - api (API routes)
  // - _next/static (static files)
  // - _next/image (image optimization files)
  // - .png (image files)
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
