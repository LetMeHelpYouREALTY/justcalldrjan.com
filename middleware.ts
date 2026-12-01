import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isAdminProtectedPath, verifyAdminBasicAuth } from '@/lib/admin-auth'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Old links with a trailing backslash (/contact\ or /contact%5C) crashed with a 500.
  // Send them to the real page with a permanent redirect.
  if (/(?:%5C|\\)+$/i.test(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/(?:%5C|\\)+$/i, '') || '/'
    return NextResponse.redirect(url, 308)
  }
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-pathname', pathname)

  if (isAdminProtectedPath(pathname)) {
    if (!process.env.ADMIN_PASSWORD) {
      return new NextResponse('Admin access is not configured.', { status: 503 })
    }
    if (!verifyAdminBasicAuth(request)) {
      return new NextResponse('Authentication required.', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Admin", charset="UTF-8"',
        },
      })
    }
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
