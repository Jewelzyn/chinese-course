'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CloseIcon, LogoMark, MenuIcon } from './Icons'

type User = { id: string; email: string; name: string } | null

export default function Header({ user }: { user: User }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '/', label: 'Главная' },
    { href: '/courses', label: 'Курсы' },
    ...(user ? [{ href: '/profile', label: 'Личный кабинет' }] : []),
  ]

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const navClass = (href: string) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive(href)
        ? 'bg-brand-600 text-white'
        : 'text-stone-700 hover:bg-brand-50 hover:text-brand-700'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <LogoMark className="h-9 w-9" />
          <span className="text-lg font-extrabold tracking-tight text-stone-900">
            Китайский <span className="text-brand-600">шаг</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={navClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          {user ? (
            <Link
              href="/profile"
              className="rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {user.name}
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-full px-4 py-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100"
              >
                Войти
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Регистрация
              </Link>
            </div>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-stone-700 hover:bg-stone-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={navClass(l.href)}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={user ? '/profile' : '/login'}
              className="rounded-full px-4 py-2 text-sm font-medium text-stone-700 hover:bg-brand-50"
              onClick={() => setOpen(false)}
            >
              {user ? user.name : 'Войти'}
            </Link>
            {!user && (
              <Link
                href="/register"
                className="rounded-full bg-brand-600 px-4 py-2 text-center text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Регистрация
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
