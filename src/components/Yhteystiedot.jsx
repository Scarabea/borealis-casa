import { Phone, Mail, MapPin } from 'lucide-react'
import Reveal from './Reveal'

export default function Yhteystiedot() {
  return (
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
  )
}
