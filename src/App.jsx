import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import Cuisines from './components/Cuisines'
import Timeline from './components/Timeline'
import Dishes from './components/Dishes'
import Footer from './components/Footer'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-dark overflow-x-hidden selection:bg-gold selection:text-black">
      {/* Noise texture overlay */}
      <div className="bg-noise fixed inset-0 pointer-events-none opacity-[0.045] z-0" />

      {/* Navbar */}
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Main content */}
      <main className="relative z-0 md:ml-[292px]">
        <Hero setMenuOpen={setMenuOpen} />
        <Philosophy />
        <Cuisines />
        <Timeline />
        <Dishes />
        <Footer />
      </main>
    </div>
  )
}

export default App
