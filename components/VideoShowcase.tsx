'use client'

import { useRef, useState } from 'react'

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  function toggle() {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      void v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-2xl">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/video-poster.jpg"
        className="aspect-video w-full object-cover"
        aria-label="Видео: Великая Китайская стена среди гор"
      >
        <source src="/videos/great-wall.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="absolute bottom-3 left-4 right-3 flex items-center justify-between gap-3 sm:bottom-4 sm:left-5 sm:right-4">
        <p className="text-xs text-white/85 sm:text-sm">Великая Китайская стена · 万里长城</p>
        <button
          type="button"
          onClick={toggle}
          className="pointer-events-auto rounded-full bg-black/50 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-brand-600"
        >
          {playing ? 'Пауза' : 'Смотреть'}
        </button>
      </div>
    </div>
  )
}
