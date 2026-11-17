import { Link, Outlet } from 'react-router-dom'

const WEB_URL = 'https://landerserveis.com'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-lined bg-ink/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="font-wide text-xl font-extrabold tracking-wide">
            LANDER
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="/#serveis" className="text-bone/80 transition hover:text-sand">
              Serveis
            </a>
            <a href="/#com" className="text-bone/80 transition hover:text-sand">
              Com treballem
            </a>
            <a
              href={WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-bone/80 transition hover:text-sand"
            >
              landerserveis.com ↗
            </a>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Link to="/login" className="px-3 py-2 text-bone/80 transition hover:text-sand">
              Inicia sessió
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-sand px-5 py-2.5 font-semibold text-ink transition hover:bg-sand2"
            >
              Registra’t
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-lined py-8 text-center text-sm text-mutd">
        © 2026 LANDER · Casa teva, sempre a punt
      </footer>
    </div>
  )
}
