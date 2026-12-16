import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { SignJWT, jwtVerify } from 'jose'
import { prisma } from './db'

export const SESSION_COOKIE = 'shag_session'
const MAX_AGE = 60 * 60 * 24 * 7

function getSecret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET ?? 'dev-secret-change-me')
}

export async function createSession(userId: string) {
  const token = await new SignJWT({ sub: userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret())

  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: MAX_AGE,
    path: '/',
  })
}

export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export const getSessionUser = cache(async () => {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null

  try {
    const { payload } = await jwtVerify(token, getSecret())
    if (!payload.sub) return null
    return await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, name: true },
    })
  } catch {
    return null
  }
})

export async function requireUser() {
  const user = await getSessionUser()
  if (!user) redirect('/login')
  return user
}
