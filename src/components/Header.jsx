import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../constants'

export default function Header({ solid }) {
  const [menuOpen, setMenu] = useState(false)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      solid ? 'bg-white/97 shadow-[0_1px_8px_rgba(0,0,0,0.10)] backdrop-blur-sm' : 'bg-transparent'
    }`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-10">
        <a href="#etusivu" style={{ fontFamily: 'var(--font-serif)' }}
          className={`text-lg font-semibold tracking-wide transition-colors duration-300 ${
            solid ? 'text-[#2C2C2C]' : 'text-white drop-shadow'
          }`}>
          Rintamamiestalo Majoitus
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map(l => (
            <a key={l.href} href={l.href}
              className={`text-sm transition-colors duration-200 hover:text-[var(--color-accent)] ${
                solid ? 'text-[#444]' : 'text-white/90 drop-shadow'
              }`}>
              {l.label}
            </a>
          ))}
          <a href="#yhteystiedot"
            className="ml-2 rounded bg-[var(--color-accent)] px-5 py-2 text-sm font-semibold
                       text-white hover:bg-[var(--color-accent-d)] transition-colors shadow-sm">
            Varaa nyt
          </a>
        </nav>

        <button type="button" aria-label="Avaa valikko"
          className={`lg:hidden p-2 transition-colors ${solid ? 'text-[#2C2C2C]' : 'text-white'}`}
          onClick={() => setMenu(o => !o)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-white border-t border-gray-100 shadow-lg lg:hidden">
            <div className="flex flex-col px-5 py-4 gap-1">
              {NAV.map(l => (
                <a key={l.href} href={l.href} onClick={() => setMenu(false)}
                  className="py-3 px-2 text-[#444] text-sm border-b border-gray-50 hover:text-[var(--color-accent)] transition-colors">
                  {l.label}
                </a>
              ))}
              <a href="#yhteystiedot" onClick={() => setMenu(false)}
                className="mt-3 rounded bg-[var(--color-accent)] py-3 text-center text-sm font-semibold text-white">
                Varaa nyt
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
