import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal'
import { ARVOSTELUT } from '../constants'

export default function Arvostelut() {
  const [arvostelu, setArvostelu] = useState(0)

  const prev = () => setArvostelu(i => (i - 1 + ARVOSTELUT.length) % ARVOSTELUT.length)
  const next = () => setArvostelu(i => (i + 1) % ARVOSTELUT.length)

  return (
    <section className="py-20 lg:py-28 bg-[var(--color-warm)]">
      <div className="mx-auto max-w-4xl px-5 lg:px-10">
        <Reveal className="text-center mb-12">
          <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
            Asiakkaiden kokemuksia
          </p>
          <h2 className="text-3xl lg:text-4xl">Mitä vieraamme sanovat</h2>
        </Reveal>
        <Reveal>
          <div className="relative bg-white rounded-sm shadow-sm p-8 lg:p-12 text-center">
            <AnimatePresence mode="wait">
              <motion.div key={arvostelu}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}>
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: ARVOSTELUT[arvostelu].tahdet }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#F5A623]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p style={{ fontFamily: 'var(--font-serif)' }}
                  className="text-lg lg:text-xl italic text-[#333] leading-relaxed mb-6">
                  "{ARVOSTELUT[arvostelu].teksti}"
                </p>
                <p className="text-sm text-[var(--color-ink-soft)] font-semibold">
                  — {ARVOSTELUT[arvostelu].nimi}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-3 mt-8">
              <button onClick={prev} aria-label="Edellinen"
                className="h-9 w-9 rounded-full border border-[var(--color-border)] flex items-center justify-center
                           text-[var(--color-ink-soft)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors">
                <ChevronLeft size={16} />
              </button>
              <div className="flex gap-2 items-center">
                {ARVOSTELUT.map((_, i) => (
                  <button key={i} onClick={() => setArvostelu(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === arvostelu ? 'w-5 bg-[var(--color-accent)]' : 'w-2 bg-[var(--color-border)]'}`} />
                ))}
              </div>
              <button onClick={next} aria-label="Seuraava"
                className="h-9 w-9 rounded-full border border-[var(--color-border)] flex items-center justify-center
                           text-[var(--color-ink-soft)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
