import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Isotip, Wordmark } from './Logo.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // A la Home la capçalera és transparent fins que es baixa; a la resta de pàgines sempre és sòlida.
  const solid = scrolled || pathname !== '/'

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className={`top${solid ? ' solid' : ''}`}>
      <Link className="brand" to="/" aria-label="LANDER">
        <Isotip className="iso" />
        <Wordmark className="word" />
      </Link>

      <nav className="nav">
        <Link to="/#serveis">Serveis</Link>
        <Link to="/#com">Com treballem</Link>
        <Link to="/#zones">Zones</Link>
        <Link to="/#tarifes">Tarifes</Link>
        <Link to="/#contacte">Contacte</Link>
      </nav>

      <div className="top-act">
        {user ? (
          <>
            <Link className="lang" to="/carret">Carret</Link>
            <span className="lang">Hola, {user.name.split(' ')[0]}</span>
            <button type="button" className="btn btn-light sm" onClick={handleLogout}>
              Tanca sessió
            </button>
          </>
        ) : (
          <>
            <Link className="lang" to="/login">
              Inicia sessió
            </Link>
            <Link className="btn btn-light sm" to="/register">
              Registra’t
            </Link>
          </>
        )}
      </div>
    </header>
  )
}
