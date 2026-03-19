import Reveal from './Reveal'

export default function TietoaMeista() {
  return (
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
  )
}
