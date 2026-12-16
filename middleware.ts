import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const SECRET = new TextEncoder().encode(process.env.AUTH_SECRET ?? 'dev-secret-change-me')

export async function middleware(req: NextRequest) {
  const token = req.cookies.get('shag_session')?.value
  let valid = false
  if (token) {
    try {
      await jwtVerify(token, SECRET)
      valid = true
    } catch {
      valid = false
    }
  }

  if (!valid) {
    const url = new URL('/login', req.url)
    url.searchParams.set('from', req.nextUrl.pathname)
    return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/profile/:path*'],
}
