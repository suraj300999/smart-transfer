import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export function middleware(request: NextRequest) {
  const currentUser = request.cookies.get('auth_session')?.value
  const { pathname } = request.nextUrl

  if (currentUser && pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/', request.url))
  }
 
  if (!currentUser && !pathname.startsWith('/login')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
}
 
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
