export const accentStyles: Record<string, { gradient: string; soft: string }> = {
  red: {
    gradient: 'from-brand-600 to-brand-800',
    soft: 'bg-brand-50 text-brand-800',
  },
  amber: {
    gradient: 'from-amber-500 to-orange-700',
    soft: 'bg-amber-50 text-amber-800',
  },
  sky: {
    gradient: 'from-sky-600 to-indigo-800',
    soft: 'bg-sky-50 text-sky-800',
  },
  emerald: {
    gradient: 'from-emerald-600 to-teal-800',
    soft: 'bg-emerald-50 text-emerald-800',
  },
  violet: {
    gradient: 'from-violet-600 to-purple-800',
    soft: 'bg-violet-50 text-violet-800',
  },
  stone: {
    gradient: 'from-stone-700 to-stone-900',
    soft: 'bg-stone-100 text-stone-800',
  },
}

export function getAccent(accent: string) {
  return accentStyles[accent] ?? accentStyles.red
}
