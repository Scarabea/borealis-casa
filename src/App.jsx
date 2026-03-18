import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Menu, X, Phone, Mail, MapPin, ChevronLeft, ChevronRight } from 'lucide-react'

/* ─── scroll-reveal wrapper ────────────────────────────────── */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const NAV = [
  { href: '#etusivu',      label: 'Etusivu' },
  { href: '#tietoa',       label: 'Tietoa meistä' },
  { href: '#palvelut',     label: 'Palvelut' },
  { href: '#galleria',     label: 'Galleria' },
  { href: '#yhteystiedot', label: 'Yhteystiedot' },
]

const PALVELUT = [
  {
    title: 'Koko talo',
    desc: 'Varaa koko rintamamiestalo omaan käyttöön. Soveltuu erinomaisesti perheille, pienille porukoille tai pitkiä vierailuja varten. Tilava olohuone, täysin varustettu keittiö ja rauhallinen piha.',
    img: '/images/accommodation/IMGP2674.jpg',
    details: ['6 nukkumapaikkaa', 'Täysi keittiö', 'Oma piha'],
  },
  {
    title: 'Huone kahdelle',
    desc: 'Viihtyisä ja kodikas huone kahdelle. Rauhallinen sijainti maalaismiljöössä, lähellä luontoa. Aamiainen sisältyy hintaan.',
    img: '/images/accommodation/IMGP2697.jpg',
    details: ['Parisänky', 'Aamiainen mukaan', 'Oma kylpyhuone'],
  },
  {
    title: 'Pitkä vuokraus',
    desc: 'Viikon, kahden viikon tai kuukauden mittainen vuokraus yksityistaloutta varten. Ihanteellinen etätyöntekijöille ja pitkillä työmatkalla oleville.',
    img: '/images/activities/IMGP2591.jpg',
    details: ['Viikko tai pidempään', 'Pyykinpesumahdollisuus', 'Edullinen viikkohinta'],
  },
]

const GALLERIA = [
  '/images/hero/IMGP1745.jpg',
  '/images/accommodation/IMGP2674.jpg',
  '/images/accommodation/IMGP2697.jpg',
  '/images/activities/IMGP2304.jpg',
  '/images/activities/IMGP2591.jpg',
  '/images/activities/IMGP2602.jpg',
  '/images/activities/IMGP2604.jpg',
  '/images/guestbook/kuva1.jpg',
  '/images/guestbook/kuva2.jpg',
]

const ARVOSTELUT = [
  {
    nimi: 'Mia K., Helsinki',
    teksti: 'Mahtava paikka! Talo oli siisti, viihtyisä ja täysin varusteltu. Isäntä oli erittäin ystävällinen ja auttavainen. Suosittelen lämpimästi kaikille, jotka etsivät kodikasta majoitusta Oulun lähialueelta.',
    tahdet: 5,
  },
  {
    nimi: 'Petri & Sanna, Tampere',
    teksti: 'Rentouduimme jo ensimmäisenä iltana – rauhallinen sijainti, kauniit maisemat ja talo täynnä persoonallisuutta. Palaamme ehdottomasti!',
    tahdet: 5,
  },
  {
    nimi: 'Thomas H., Ruotsi',
    teksti: 'Authentic Finnish countryside experience. The house was clean, warm and full of character. Perfect base for visiting Oulu.',
    tahdet: 5,
  },
]

export default function App() {
  const [solid, setSolid]         = useState(false)
  const [menuOpen, setMenu]       = useState(false)
  const [lightbox, setLightbox]   = useState(null)
  const [arvostelu, setArvostelu] = useState(0)

  useEffect(() => {
    const fn = () => setSolid(window.scrollY > 60)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const prevArvostelu = () => setArvostelu(i => (i - 1 + ARVOSTELUT.length) % ARVOSTELUT.length)
  const nextArvostelu = () => setArvostelu(i => (i + 1) % ARVOSTELUT.length)

  return (
    <div className="max-w-7xl mx-auto" style={{ fontFamily: 'var(--font-sans)', background: 'var(--color-bg)', color: 'var(--color-ink)' }}>

      {/* ── HEADER ── */}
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
            /*</div>style={{ fontFamily: 'var(--font-serif)' }}*/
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

      {/* ── HIGHLIGHTS STRIP ── */}
      <section className="bg-[var(--color-accent)] text-white py-10">
        <div className="mx-auto max-w-6xl px-5 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            {[
              ['Rauhallinen maalaismiljöö', 'Hiljaisuus ja pohjoinen luonto aivan ikkunan takana.'],
              ['Kodikas majoitus',          'Täysin varusteltu talo – kuin kotonasi.'],
              ['Lähellä luontoa',           'Metsät, järvet ja reitit muutaman minuutin ajomatkan päässä.'],
            ].map(([t, d]) => (
              <div key={t} className="flex gap-3 items-start justify-center sm:justify-start">
                <div className="mt-1 h-2 w-2 rounded-full bg-white/60 shrink-0" />
                <div>
                  <p className="font-semibold text-sm">{t}</p>
                  <p className="text-white/75 text-sm mt-0.5">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main>
        {/* ── TIETOA MEISTÄ ── */}
        <section id="tietoa" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <Reveal>
                <div className="overflow-hidden rounded-sm shadow-lg">
                  <img src="/images/accommodation/IMGP2697.jpg"
                    alt="Rintamamiestalo sisätilat"
                    className="w-full h-80 lg:h-[460px] object-cover transition-transform duration-700 hover:scale-[1.03]" />
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase font-semibold mb-3">
                  Tietoa meistä
                </p>
                <h2 className="text-3xl lg:text-4xl mb-6 leading-snug">
                  "Mukavaa majoitusta Oulussa"
                </h2>
                <p className="text-[var(--color-ink-mid)] leading-relaxed mb-5">
                  Tarjoamme viihtyisää ja kodikasta majoitusta vanhassa rintamamiestalossa
                  Oulun lähialueella. Talo on täysin varusteltu ja soveltuu erinomaisesti
                  lyhytaikaiseen vuokraukseen esimerkiksi lomailijoille tai työmatkalaisille.
                </p>
                <p className="text-[var(--color-ink-mid)] leading-relaxed mb-8">
                  Vanha rintamamiestalo on säilyttänyt alkuperäisen viehätyksensä, mutta
                  tarjoaa modernit mukavuudet. Tervetuloa nauttimaan ainutlaatuisesta tunnelmasta!
                </p>
                <ul className="space-y-2 mb-8">
                  {['Rauhallinen maalaismiljöö', 'Kodikas ja viihtyisä', 'Lähellä Oulua ja luontoa', 'Lomailijoille ja työmatkalaisille'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[var(--color-ink-mid)]">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#palvelut"
                  className="inline-block rounded bg-[var(--color-accent)] px-7 py-3 text-sm
                             font-semibold text-white hover:bg-[var(--color-accent-d)] transition-colors">
                  Kaikki palvelut
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── PALVELUT ── */}
        <section id="palvelut" className="py-20 lg:py-28 bg-[var(--color-warm)]">
          <div className="mx-auto max-w-6xl px-5 lg:px-10">
            <Reveal className="text-center mb-14">
              <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
                Majoitusvaihtoehdot
              </p>
              <h2 className="text-3xl lg:text-4xl">Kodinomainen majoitus Oulussa</h2>
              <p className="mt-4 text-[var(--color-ink-mid)] max-w-xl mx-auto">
                Tarjoamme joustavaa majoitusta tarpeesi mukaan — lyhyestä vierailusta pitkään vuokraukseen.
              </p>
            </Reveal>

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {PALVELUT.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.1}>
                  <article className="bg-white rounded-sm shadow-sm overflow-hidden
                                      hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
                    <div className="overflow-hidden h-52">
                      <img src={p.img} alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 style={{ fontFamily: 'var(--font-serif)' }} className="text-xl mb-3">{p.title}</h3>
                      <p className="text-[var(--color-ink-mid)] text-sm leading-relaxed flex-1 mb-5">{p.desc}</p>
                      <ul className="space-y-1.5 border-t border-[var(--color-border)] pt-4">
                        {p.details.map(d => (
                          <li key={d} className="flex items-center gap-2 text-xs text-[var(--color-ink-soft)]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12 text-center" delay={0.2}>
              <a href="#yhteystiedot"
                className="inline-block rounded bg-[var(--color-accent)] px-8 py-3.5 text-sm
                           font-semibold text-white hover:bg-[var(--color-accent-d)] transition-colors shadow">
                Pyydä tarjous tai varaa
              </a>
            </Reveal>
          </div>
        </section>

        {/* ── GALLERIA ── */}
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

        {/* ── ARVOSTELUT ── */}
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
                  <button onClick={prevArvostelu} aria-label="Edellinen"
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
                  <button onClick={nextArvostelu} aria-label="Seuraava"
                    className="h-9 w-9 rounded-full border border-[var(--color-border)] flex items-center justify-center
                               text-[var(--color-ink-soft)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── YHTEYSTIEDOT ── */}
        <section id="yhteystiedot" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-10">
            <Reveal className="text-center mb-14">
              <p className="text-[var(--color-accent)] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
                Yhteystiedot
              </p>
              <h2 className="text-3xl lg:text-4xl">Ota yhteyttä</h2>
              <p className="mt-4 text-[var(--color-ink-mid)] max-w-md mx-auto">
                Tervetuloa viihtyisään majoitukseen! Etsitkö lyhytaikaista majoitusta Oulun lähialueelta?
              </p>
            </Reveal>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <Reveal>
                <h3 style={{ fontFamily: 'var(--font-serif)' }} className="text-xl mb-6">
                  Rintamamiestalo Majoitus
                </h3>
                <div className="space-y-5">
                  {[
                    { Icon: MapPin, label: 'Osoite',     value: 'Oulun lähialue, Pohjois-Suomi' },
                    { Icon: Phone, label: 'Puhelin',    value: '07-3640569' },
                    { Icon: Mail,  label: 'Sähköposti', value: 'info@rintamamiestalo.fi' },
                  ].map(({ Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-[var(--color-warm)] flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-[var(--color-accent)]" />
                      </div>
                      <div>
                        <p className="text-xs text-[var(--color-ink-soft)] uppercase tracking-wider mb-0.5">{label}</p>
                        <p className="text-sm">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
                  <p className="text-xs text-[var(--color-ink-soft)] uppercase tracking-wider mb-2">Seuraa meitä</p>
                  <a href="#" className="text-sm text-[var(--color-accent)] hover:underline">@facebooksivu</a>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <form className="bg-[var(--color-warm)] rounded-sm p-7 lg:p-8 space-y-4">
                  <h3 style={{ fontFamily: 'var(--font-serif)' }} className="text-xl mb-1">Lähetä viesti</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[var(--color-ink-soft)] mb-1.5">Nimi *</label>
                      <input type="text" placeholder="Etunimi Sukunimi" required
                        className="w-full rounded border border-[var(--color-border)] bg-white px-4 py-3
                                   text-sm placeholder:text-[var(--color-ink-soft)]/60
                                   focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs text-[var(--color-ink-soft)] mb-1.5">Sähköposti *</label>
                      <input type="email" placeholder="nimi@esimerkki.fi" required
                        className="w-full rounded border border-[var(--color-border)] bg-white px-4 py-3
                                   text-sm placeholder:text-[var(--color-ink-soft)]/60
                                   focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-ink-soft)] mb-1.5">Puhelin</label>
                    <input type="tel" placeholder="+358 xx xxx xxxx"
                      className="w-full rounded border border-[var(--color-border)] bg-white px-4 py-3
                                 text-sm placeholder:text-[var(--color-ink-soft)]/60
                                 focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[var(--color-ink-soft)] mb-1.5">Saapuminen</label>
                      <input type="date"
                        className="w-full rounded border border-[var(--color-border)] bg-white px-4 py-3
                                   text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs text-[var(--color-ink-soft)] mb-1.5">Lähtö</label>
                      <input type="date"
                        className="w-full rounded border border-[var(--color-border)] bg-white px-4 py-3
                                   text-sm focus:outline-none focus:border-[var(--color-accent)] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-ink-soft)] mb-1.5">Viesti</label>
                    <textarea rows={4} placeholder="Kerro tarpeistasi tai kysy lisää…"
                      className="w-full rounded border border-[var(--color-border)] bg-white px-4 py-3
                                 text-sm placeholder:text-[var(--color-ink-soft)]/60
                                 focus:outline-none focus:border-[var(--color-accent)] transition-colors resize-none" />
                  </div>
                  <button type="submit"
                    className="w-full rounded bg-[var(--color-accent)] py-3.5 text-sm font-semibold
                               text-white hover:bg-[var(--color-accent-d)] active:scale-[0.99] transition-all duration-200">
                    Lähetä viesti
                  </button>
                  <p className="text-center text-xs text-[var(--color-ink-soft)]">Vastaamme mahdollisimman pian.</p>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-[#2C2C2C] text-white/60">
        <div className="mx-auto max-w-6xl px-5 lg:px-10 py-10">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <p style={{ fontFamily: 'var(--font-serif)' }} className="text-white text-lg mb-3">
                Rintamamiestalo Majoitus
              </p>
              <p className="text-sm leading-relaxed">
                Kodikas ja viihtyisä lyhytaikainen majoitus Oulun lähialueella.
              </p>
            </div>
            <div>
              <p className="text-white text-xs uppercase tracking-wider mb-3 font-semibold">Sivukartta</p>
              <ul className="space-y-1.5">
                {NAV.map(l => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm hover:text-white transition-colors">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white text-xs uppercase tracking-wider mb-3 font-semibold">Yhteystiedot</p>
              <ul className="space-y-1.5 text-sm">
                <li>Oulun lähialue, Pohjois-Suomi</li>
                <li>07-3640569</li>
                <li>info@rintamamiestalo.fi</li>
                <li className="pt-1"><a href="#" className="hover:text-white transition-colors">@facebooksivu</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span>© {new Date().getFullYear()} Rintamamiestalo Majoitus. Kaikki oikeudet pidätetään.</span>
            <span className="text-white/35">Kuvat: omat</span>
          </div>
        </div>
      </footer>

      {/* ── LIGHTBOX ── */}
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

      {/* ── MOBILE STICKY CTA ── */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden
                      border-t border-gray-200 bg-white/97 backdrop-blur-sm px-4 py-3">
        <a href="#yhteystiedot"
          className="block w-full rounded bg-[var(--color-accent)] py-3.5 text-center
                     text-sm font-semibold text-white">
          Varaa majoitus
        </a>
      </div>
    </div>
  )
}
