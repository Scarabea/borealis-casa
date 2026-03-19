import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="etusivu" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <motion.img
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        src="/images/hero/IMGP1745.jpg"
        alt="Rintamamiestalo talvimaisemassa"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/65" />

      <div className="relative z-10 text-center px-5 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-white/80 text-xs tracking-[0.25em] uppercase mb-5">
          Oulu · Pohjois-Suomi
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          style={{ fontFamily: 'var(--font-serif)', textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}
          className="text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
          Ainutlaatuinen majoitus Oulussa.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="text-white/85 text-base leading-relaxed mb-10 max-w-xl mx-auto">
          Tervetuloa viihtymään vanhan rintamamiestalon tunnelmallisessa ympäristössä!
          Tarjoamme lyhytaikaista majoitusta Oulun lähialueella.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="flex flex-wrap justify-center gap-3">
          <a href="#tietoa"
            className="rounded bg-[var(--color-accent)] px-7 py-3 text-sm font-semibold
                       text-white hover:bg-[var(--color-accent-d)] transition-colors shadow-md">
            Tietoa meistä
          </a>
          <a href="#palvelut"
            className="rounded border border-white/70 bg-white/10 px-7 py-3 text-sm
                       font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors">
            Katso palvelut
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-10 w-[1px] bg-white/40 mx-auto" />
      </motion.div>
    </section>
  )
}
