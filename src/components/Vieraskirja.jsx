import { useState, useEffect, useCallback } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
const MotionImg = Motion.img
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal'
import { VIERASKIRJA } from '../constants'

const AUTO_INTERVAL = 4500

export default function Vieraskirja() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [direction, setDirection] = useState(1)

  const go = useCallback((next) => {
    const target = (next + VIERASKIRJA.length) % VIERASKIRJA.length
    setDirection(target > current || (current === VIERASKIRJA.length - 1 && target === 0) ? 1 : -1)
    setCurrent(target)
  }, [current])

  const prev = useCallback(() => {
    setDirection(-1)
    setCurrent(i => (i - 1 + VIERASKIRJA.length) % VIERASKIRJA.length)
  }, [])

  const next = useCallback(() => {
    setDirection(1)
    setCurrent(i => (i + 1) % VIERASKIRJA.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setDirection(1)
      setCurrent(i => (i + 1) % VIERASKIRJA.length)
    }, AUTO_INTERVAL)
    return () => clearInterval(id)
  }, [paused])

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  }

  return (
    <section className="py-20 lg:py-28 bg-[var(--color-warm)]">
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <Reveal className="text-center mb-12">
          <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
            Kuvia talosta
          </p>
          <h2 className="text-3xl lg:text-4xl">Vieraskirja</h2>
          <p className="mt-4 text-[var(--color-ink-mid)] max-w-md mx-auto">
            Talomme tunnelmaa vieraiden silmin.
          </p>
        </Reveal>

        <Reveal>
          <div
            className="relative overflow-hidden rounded-sm shadow-md bg-[var(--color-surface)]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Image */}
            <div className="relative aspect-[16/9] overflow-hidden">
              <AnimatePresence custom={direction} mode="wait">
                <MotionImg
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                  src={VIERASKIRJA[current].src}
                  alt={VIERASKIRJA[current].alt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Counter */}
              <span className="absolute bottom-4 right-4 text-white/70 text-xs tabular-nums select-none">
                {current + 1} / {VIERASKIRJA.length}
              </span>
            </div>

            {/* Navigation arrows */}
            <button
              aria-label="Edellinen kuva"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full
                         bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white
                         flex items-center justify-center transition-colors duration-200">
              <ChevronLeft size={20} />
            </button>
            <button
              aria-label="Seuraava kuva"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full
                         bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white
                         flex items-center justify-center transition-colors duration-200">
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-5">
            {VIERASKIRJA.map((_, i) => (
              <button
                key={i}
                aria-label={`Kuva ${i + 1}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-6 bg-[var(--color-accent)]'
                    : 'w-2 bg-[var(--color-border)] hover:bg-[var(--color-accent)]/50'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
