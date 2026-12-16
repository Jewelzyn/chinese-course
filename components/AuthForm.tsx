'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import Link from 'next/link'
import type { AuthState } from '@/app/actions/auth'

type Props = {
  mode: 'login' | 'register'
  action: (prev: AuthState, formData: FormData) => Promise<AuthState>
}

const inputClass =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-stone-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100'

function SubmitButton({ mode }: { mode: 'login' | 'register' }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-full bg-brand-600 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? 'Подождите…' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
    </button>
  )
}

export default function AuthForm({ mode, action }: Props) {
  const [state, formAction] = useActionState(action, {})

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold tracking-tight text-stone-900">
          {mode === 'login' ? 'С возвращением!' : 'Создать аккаунт'}
        </h1>
        <p className="mt-1.5 text-sm text-stone-500">
          {mode === 'login'
            ? 'Войдите, чтобы продолжить обучение'
            : 'Зарегистрируйтесь, чтобы сохранять прогресс'}
        </p>

        {mode === 'login' && (
          <div className="mt-4 rounded-xl bg-stone-50 px-4 py-3 text-xs leading-relaxed text-stone-600">
            Тестовый аккаунт: <b>student@test.ru</b> · пароль: <b>password123</b>
          </div>
        )}

        <form action={formAction} className="mt-6 space-y-4">
          {mode === 'register' && (
            <label className="block text-sm font-medium text-stone-700">
              Имя
              <input type="text" name="name" required minLength={2} placeholder="Как к вам обращаться" className={inputClass} />
            </label>
          )}
          <label className="block text-sm font-medium text-stone-700">
            Email
            <input type="email" name="email" required placeholder="you@example.com" className={inputClass} />
          </label>
          <label className="block text-sm font-medium text-stone-700">
            Пароль
            <input
              type="password"
              name="password"
              required
              minLength={6}
              placeholder={mode === 'register' ? 'Минимум 6 символов' : 'Ваш пароль'}
              className={inputClass}
            />
          </label>

          {state.error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>
          )}

          <SubmitButton mode={mode} />
        </form>

        <p className="mt-5 text-center text-sm text-stone-500">
          {mode === 'login' ? (
            <>
              Нет аккаунта?{' '}
              <Link href="/register" className="font-semibold text-brand-700 hover:underline">
                Зарегистрироваться
              </Link>
            </>
          ) : (
            <>
              Уже есть аккаунт?{' '}
              <Link href="/login" className="font-semibold text-brand-700 hover:underline">
                Войти
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
