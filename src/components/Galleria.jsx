import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal'
import { GALLERIA } from '../constants'

export default function Galleria() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      <section id="galleria" className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 lg:px-10">
          <Reveal className="text-center mb-12">
            <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
              Galleria
            </p>
            <h2 className="text-3xl lg:text-4xl">Kodinomainen majoitus Oulussa</h2>
            <p className="mt-4 text-[var(--color-ink-mid)] max-w-md mx-auto">
              Tutustu valokuvagalleriaamme ja ihastu ainutlaatuiseen tunnelmaan ja viehättäviin yksityiskohtiin.
            </p>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {GALLERIA.map((src, i) => (
                <button key={src} onClick={() => setLightbox(i)}
                  className="overflow-hidden rounded-sm aspect-square focus:outline-none
                             focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]">
                  <img src={src} alt={`Kuva ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 hover:brightness-95
                               transition-all duration-500 cursor-pointer" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <button aria-label="Sulje" onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 text-white/70 hover:text-white">
              <X size={28} />
            </button>
            <button aria-label="Edellinen kuva"
              onClick={e => { e.stopPropagation(); setLightbox(i => (i - 1 + GALLERIA.length) % GALLERIA.length) }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2">
              <ChevronLeft size={32} />
            </button>
            <motion.img key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              src={GALLERIA[lightbox]} alt={`Galleriakuva ${lightbox + 1}`}
              className="max-h-[85vh] max-w-full rounded-sm shadow-2xl object-contain"
              onClick={e => e.stopPropagation()} />
            <button aria-label="Seuraava kuva"
              onClick={e => { e.stopPropagation(); setLightbox(i => (i + 1) % GALLERIA.length) }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2">
              <ChevronRight size={32} />
            </button>
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 text-sm">
              {lightbox + 1} / {GALLERIA.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
