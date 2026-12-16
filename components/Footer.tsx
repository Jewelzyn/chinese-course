import Link from 'next/link'
import { LogoMark } from './Icons'

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <LogoMark className="h-7 w-7" />
          <span className="text-sm font-bold text-stone-800">Китайский шаг</span>
          <span className="zh text-sm text-stone-400">一步</span>
        </div>
        <p className="text-xs text-stone-500">
          Учебный проект · <Link href="/courses" className="text-brand-700 hover:underline">Каталог курсов</Link>
          {' · '}<span className="zh">千里之行，始于足下</span> — путь в тысячу ли начинается с одного шага
        </p>
      </div>
    </footer>
  )
}
