export default function Highlights() {
  return (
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
  )
}
