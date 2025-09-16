import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
// This middleware is currently disabled to prevent redirect loops.
export function middleware(request: NextRequest) {
  return NextResponse.next()
}
 
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}
