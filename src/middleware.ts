import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
  const currentUser = request.cookies.get('auth_session')?.value
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/login') && !currentUser) {
    // Set cookie and redirect to the page they were trying to access
    const response = NextResponse.redirect(new URL(request.nextUrl.searchParams.get('next') || '/', request.url));
    response.cookies.set('auth_session', 'authenticated_user', { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 24 * 7 });
    return response;
  }
 
  if (currentUser && pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/', request.url))
  }
 
  if (!currentUser && !pathname.startsWith('/login')) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl)
  }
}
 
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
