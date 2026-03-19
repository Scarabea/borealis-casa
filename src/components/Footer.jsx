import { NAV } from '../constants'

export default function Footer() {
  return (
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
  )
}
