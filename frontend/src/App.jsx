import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Fab from './components/Fab.jsx'

// Les classes "js" i "ready" activen els estats inicials de les animacions del CSS de la web.
export default function App() {
  const { pathname, hash } = useLocation()

  // En canviar de pàgina (sense àncora) tornem a dalt de tot.
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="js ready">
      <Header />
      <main id="inici">
        <Outlet />
      </main>
      <Footer />
      <Fab />
    </div>
  )
}
