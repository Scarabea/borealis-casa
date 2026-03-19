import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import AboutUs from './components/AboutUs'
import Services from './components/Services'
import Galleria from './components/Galleria'
import Reviews from './components/Reviews'
import Guestbook from './components/Guestbook'
import Contacts from './components/Contacts'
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
        <AboutUs />
        <Services />
        <Galleria />
        <Reviews />
        <Guestbook />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}
