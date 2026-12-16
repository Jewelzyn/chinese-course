'use server'

import { redirect } from 'next/navigation'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/db'
import { clearSession, createSession } from '@/lib/auth'

export type AuthState = { error?: string }

export async function register(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')

  if (name.length < 2) return { error: 'Введите имя (минимум 2 символа).' }
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: 'Введите корректный email.' }
  if (password.length < 6) return { error: 'Пароль должен быть не короче 6 символов.' }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return { error: 'Пользователь с таким email уже зарегистрирован.' }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({ data: { name, email, passwordHash } })
  await createSession(user.id)
  redirect('/courses')
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) return { error: 'Введите email и пароль.' }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return { error: 'Неверный email или пароль.' }
  }

  await createSession(user.id)
  redirect('/profile')
}

export async function logout() {
  await clearSession()
  redirect('/')
}
