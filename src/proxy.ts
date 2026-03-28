import { NextRequest, NextResponse } from 'next/server'

const PROTECTED_ROUTES = ['/dashboard', '/profile']
const AUTH_ROUTES = ['/login', '/register']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('access_token')?.value

  const isProtected = PROTECTED_ROUTES.some((r) => pathname.startsWith(r))
  const isAuthPage = AUTH_ROUTES.some((r) => pathname.startsWith(r))

  // Jika tidak ada token dan mencoba mengakses halaman yang dilindungi -> arahkan ke login
  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Jika ada token tapi mengunjungi halaman auth -> arahkan ke dashboard
  if (isAuthPage && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  // Menjalankan proxy pada semua route kecuali internal Next.js dan file statis
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
}