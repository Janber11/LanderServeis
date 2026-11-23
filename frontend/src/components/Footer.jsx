import { Link } from 'react-router-dom'
import { Isotip, Wordmark } from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-brand">
        <Isotip className="iso" />
        <Wordmark className="word" />
      </div>
      <p className="slogan">Casa teva, sempre a punt</p>
      <p className="foot-meta">
        Lampisteria i serveis a domicili al Vallès Occidental. · Dilluns a divendres, de 8 a 17 h
        <br />
        <Link to="/#feina">Treballa amb nosaltres</Link>
        <br />© 2026 LANDER ·{' '}
        <a href="https://landerserveis.com/avis-legal/" target="_blank" rel="noopener noreferrer">
          Avís legal
        </a>{' '}
        ·{' '}
        <a href="https://landerserveis.com" target="_blank" rel="noopener noreferrer">
          landerserveis.com
        </a>
      </p>
    </footer>
  )
}
