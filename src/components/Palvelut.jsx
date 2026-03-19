import Reveal from './Reveal'
import { PALVELUT } from '../constants'

export default function Palvelut() {
  return (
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
  )
}
