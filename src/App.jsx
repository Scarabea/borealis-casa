import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import TietoaMeista from './components/TietoaMeista'
import Palvelut from './components/Palvelut'
import Galleria from './components/Galleria'
import Arvostelut from './components/Arvostelut'
import Vieraskirja from './components/Vieraskirja'
import Yhteystiedot from './components/Yhteystiedot'
import Footer from './components/Footer'

export default function App() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const fn = () => setSolid(window.scrollY > 60)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <div style={{ fontFamily: 'var(--font-sans)', background: 'var(--color-bg)', color: 'var(--color-ink)' }}>
      <Header solid={solid} />
      <Hero />
      <Highlights />
      <main>
        <TietoaMeista />
        <Palvelut />
        <Galleria />
        <Arvostelut />
        <Vieraskirja />
        <Yhteystiedot />
      </main>
      <Footer />
    </div>
  )
}
