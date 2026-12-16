'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from './Icons'

export type ArtSlide = {
  src: string
  title: string
  chinese: string
  pinyin: string
  credit: string
  position?: string
}

export default function ArtCarousel({ slides }: { slides: ArtSlide[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length])
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), [slides.length])

  useEffect(() => {
    if (paused || slides.length < 2) return
    timer.current = setInterval(next, 5000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [paused, next, slides.length])

  return (
    <div
      className="group relative overflow-hidden rounded-3xl bg-stone-900 shadow-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-label="Галерея пейзажей и искусства Китая"
    >
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div key={slide.src} className="relative aspect-[4/3] w-full shrink-0 sm:aspect-[16/8] lg:aspect-[21/9]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.src}
              alt={slide.title}
              loading={i === 0 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover"
              style={{ objectPosition: slide.position ?? 'center' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
              <p className="zh text-lg font-semibold text-white/90 sm:text-2xl">{slide.chinese}</p>
              <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">{slide.title}</h3>
              <p className="mt-1 text-xs text-white/70 sm:text-sm">{slide.pinyin} · {slide.credit}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Предыдущее изображение"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white opacity-90 backdrop-blur transition-all hover:bg-brand-600 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Следующее изображение"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white opacity-90 backdrop-blur transition-all hover:bg-brand-600 sm:opacity-0 sm:group-hover:opacity-100"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>

      <div className="absolute bottom-5 right-5 hidden items-center gap-2 sm:flex">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Слайд ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-6 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
      <div className="absolute bottom-5 right-5 rounded-full bg-black/45 px-2.5 py-0.5 text-xs font-medium text-white/90 sm:hidden">
        {index + 1} / {slides.length}
      </div>
    </div>
  )
}
