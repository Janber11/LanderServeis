import Carret from './Carret.jsx'
import { Fragment, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Isotip, IsotipSymbol, Wordmark } from '../components/Logo.jsx'
import Tarifes from '../components/Tarifes.jsx'

const WHATSAPP = 'https://wa.me/34722430807'
const PHONE = 'tel:+34722430807'

const MARQUEE = [
  'Fontaneria',
  'Electricitat',
  'Muntatges',
  'Petites reformes',
  'Pressupost clar',
  'Vallès Occidental',
]

const SERVICES = [
  {
    title: 'Fontaneria',
    text: 'Fuites, aixetes, desaigües i escalfadors.',
    items: [
      'Detecció i reparació de fuites',
      'Aixetes, inodors i cisternes',
      'Desembussos de piques i desaigües',
      'Escalfadors i termos',
      'Dutxes i canonades',
    ],
    icon: (
      <>
        <path d="M32 8C32 8 14 28 14 40a18 18 0 0 0 36 0C50 28 32 8 32 8Z" />
        <path d="M24 42a8 8 0 0 0 8 8" />
      </>
    ),
  },
  {
    title: 'Electricitat',
    text: 'Endolls, llums i petites avaries.',
    items: ['Endolls i interruptors', 'Punts de llum i làmpades', 'Avaries i petites instal·lacions'],
    icon: <path d="M36 6 14 36h16l-4 22 24-32H34l2-20Z" />,
  },
  {
    title: 'Muntatges',
    text: 'Mobles, electrodomèstics i accessoris.',
    items: ['Mobles i prestatges', 'Electrodomèstics', 'Accessoris de bany i cuina'],
    icon: (
      <path d="M44 8a12 12 0 0 0-11 16L10 47a5 5 0 0 0 7 7l23-23A12 12 0 0 0 56 20l-7 7-7-2-2-7 7-7a12 12 0 0 0-3-3Z" />
    ),
  },
  {
    title: 'Petites reformes',
    text: 'Banys, cuines i acabats.',
    items: ['Canvi de plat de dutxa i mampara', 'Arranjaments de bany i cuina', 'Repassos i acabats'],
    icon: (
      <>
        <rect x="10" y="10" width="20" height="20" rx="2" />
        <rect x="34" y="10" width="20" height="20" rx="2" />
        <rect x="10" y="34" width="20" height="20" rx="2" />
        <path d="M34 44h20M44 34v20" />
      </>
    ),
  },
]

const VALUES = ['Proximitat', 'Confiança', 'Ofici', 'Qualitat']

const STEPS = [
  { n: '01', title: 'Explica’ns què passa', text: 'Envia’ns una foto de l’avaria i la població per WhatsApp, o truca’ns.' },
  { n: '02', title: 'Et diem el preu', text: 'Et donem pressupost clar abans de tocar res.' },
  { n: '03', title: 'Ho deixem resolt', text: 'Venim a casa teva, fem la feina i ho deixem net.' },
]

const TOWNS = [
  'Sabadell',
  'Sant Quirze del Vallès',
  'Palau-solità i Plegamans',
  'Polinyà',
  'Sentmenat',
  'Barberà del Vallès',
]

const JOB_STEPS = [
  'Envia’ns el CV (PDF o foto) per correu o WhatsApp.',
  'El revisem i, si encaixa, et truquem.',
  'Quedem per fer l’entrevista.',
]

export default function Home() {
  const { hash } = useLocation()
  const barRef = useRef(null)

  // Anar a l'àncora (#serveis, #tarifes...) quan s'arriba des d'una altra pàgina.
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
  }, [hash])

  // Barra de progrés de scroll (la "canonada" de la dreta).
  useEffect(() => {
    const onScroll = () => {
      const bar = barRef.current
      if (!bar) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      bar.style.setProperty('--p', p.toFixed(3))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Animació d'aparició en fer scroll: afegeix la classe "in" quan l'element entra a la pantalla.
  useEffect(() => {
    const items = document.querySelectorAll('.rv, .steps')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <IsotipSymbol />
      <div className="pipe-progress" aria-hidden="true">
        <i ref={barRef} />
      </div>

      <section className="hero">
        <div className="caustic" aria-hidden="true" />
        <div className="hero-in">
          <div className="logo-anim" aria-hidden="true">
            <div className="logo-fill">
              <Isotip className="iso" />
            </div>
            <div className="logo-word">
              <Wordmark className="word" />
            </div>
            <p className="slogan">Casa teva, sempre a punt</p>
          </div>
          <div className="hero-txt">
            <p className="kicker rv">Lampista al Vallès Occidental</p>
            <h1>
              <span className="w"><span style={{ '--i': 0 }}>Més</span></span>{' '}
              <span className="w"><span style={{ '--i': 1 }}>que</span></span>{' '}
              <span className="w"><span style={{ '--i': 2 }}>reparacions.</span></span>{' '}
              <br />{' '}
              <span className="w"><span style={{ '--i': 4 }}>Tranquil·litat.</span></span>
            </h1>
            <p className="lead rv" style={{ '--d': '500ms' }}>
              Som el teu lampista de confiança al Vallès Occidental. Fuites, aixetes, desaigües,
              escalfadors, endolls o un moble per muntar: ens ho expliques, venim i ho deixem
              resolt.
            </p>
            <div className="ctas rv" style={{ '--d': '650ms' }}>
              <a className="btn btn-sand" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <i className="dot" />
                Envia una foto per WhatsApp
              </a>
              <a className="btn btn-ghost" href={PHONE}>
                Truca al <span className="nw">722 43 08 07</span>
              </a>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#serveis" aria-label="Baixa">
          <span>Baixa</span>
          <i />
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="mq-track">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <Fragment key={i}>
              <span>{t}</span>
              <svg viewBox="0 0 362 158" className="mq-iso">
                <use href="#isotip" />
              </svg>
            </Fragment>
          ))}
        </div>
      </div>

      <section className="band" id="serveis">
        <div className="head">
          <p className="kicker rv">Serveis</p>
          <h2 className="rv">Un sol professional per a tota la casa</h2>
          <p className="sub rv" style={{ '--d': '120ms' }}>
            Feina neta, preu clar abans de començar i sense sorpreses.
          </p>
        </div>
        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <article className="svc rv" style={{ '--d': `${i * 90}ms` }} key={s.title}>
              <svg className="ico" viewBox="0 0 64 64" aria-hidden="true">
                {s.icon}
              </svg>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <ul className="values">
        {VALUES.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>

      <section className="band dark" id="com">
        <div className="head">
          <p className="kicker rv">Com treballem</p>
          <h2 className="rv">Arribem. Solucionem. Tu continues.</h2>
        </div>
        <ol className="steps">
          <li className="flow" aria-hidden="true">
            <i />
          </li>
          {STEPS.map((s, i) => (
            <li className="step rv" style={{ '--d': `${i * 120}ms` }} key={s.n}>
              <span className="n">{s.n}</span>
              <b>{s.title}</b>
              <span className="t">{s.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="band sand" id="zones">
        <div className="zones">
          <div>
            <p className="kicker rv">Zones</p>
            <h2 className="rv">On treballem</h2>
            <p className="sub rv">Servei a domicili a tot el Vallès Occidental, especialment a:</p>
            <ul className="towns">
              {TOWNS.map((t, i) => (
                <li className="rv" style={{ '--d': `${i * 60}ms` }} key={t}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="hours rv">
            <svg viewBox="0 0 64 64" className="clock" aria-hidden="true">
              <circle cx="32" cy="32" r="26" />
              <path className="hand" d="M32 32V16" />
              <path d="M32 32l10 6" />
            </svg>
            <span>Horari</span>
            <b>Dilluns a divendres, de 8 a 17 h</b>
          </div>
        </div>
      </section>

      <section className="band" id="tarifes">
        <div className="head">
          <p className="kicker rv">Tarifes</p>
          <h2 className="rv">Preus clars, abans de començar</h2>
          <p className="sub rv" style={{ '--d': '120ms' }}>
            Els preus més habituals. Per a qualsevol altra feina, envia’ns fotos per WhatsApp i et
            passem pressupost.
          </p>
        </div>
        <Tarifes />
      </section>

      <Carret />

      <section className="band jobs" id="feina">
        <div className="jobs-in">
          <div>
            <p className="kicker rv">Treballa amb nosaltres</p>
            <h2 className="rv">Vols formar part de LANDER?</h2>
            <p className="sub rv" style={{ '--d': '120ms' }}>
              Busquem gent d’ofici, amb ganes de fer les coses ben fetes i de tractar bé els
              clients. Envia’ns el teu CV i et contactarem per fer una entrevista.
            </p>
            <div className="ctas rv" style={{ '--d': '220ms' }}>
              <a
                className="btn btn-sand"
                href="mailto:info@landerserveis.com?subject=CV%20%C2%B7%20Treballa%20amb%20LANDER"
              >
                Envia el CV per correu
              </a>
              <a
                className="btn btn-ghost"
                href="https://wa.me/34722430807?text=Hola%21%20Vull%20treballar%20amb%20LANDER.%20Us%20envio%20el%20meu%20CV."
                target="_blank"
                rel="noopener noreferrer"
              >
                Envia el CV per WhatsApp
              </a>
            </div>
            <p className="jb-mail rv">info@landerserveis.com · 722 43 08 07</p>
          </div>
          <div>
            <ol className="jsteps">
              {JOB_STEPS.map((t, i) => (
                <li className="rv" style={{ '--d': `${i * 100}ms` }} key={t}>
                  <span>{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
            <p className="jpriv">
              <a href="https://landerserveis.com/avis-legal/" target="_blank" rel="noopener noreferrer">
                Farem servir el teu CV només per a processos de selecció de LANDER. Més informació a
                l’avís legal.
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="cta-big" id="contacte">
        <div className="caustic" aria-hidden="true" />
        <div className="cta-in">
          <p className="kicker rv">Contacte</p>
          <h2 className="rv">Tens una avaria?</h2>
          <p className="sub rv" style={{ '--d': '120ms' }}>
            Envia’ns una foto i et diem què és i quant costa.
          </p>
          <a
            className="btn btn-sand xl rv"
            style={{ '--d': '220ms' }}
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="dot" />
            Envia una foto per WhatsApp
          </a>
          <div className="contact">
            <a className="card rv" style={{ '--d': '0ms' }} href={PHONE}>
              <span>Telèfon</span>
              <b>722 43 08 07</b>
            </a>
            <a className="card rv" style={{ '--d': '90ms' }} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <span>WhatsApp</span>
              <b>722 43 08 07</b>
            </a>
            <div className="card rv" style={{ '--d': '180ms' }}>
              <span>Correu</span>
              <a href="mailto:info@landerserveis.com">
                <b>info@landerserveis.com</b>
              </a>
              <a href="mailto:david@landerserveis.com">
                <b>david@landerserveis.com</b>
              </a>
            </div>
          </div>
          <p className="sub rv" style={{ '--d': '300ms' }}>
            Ja ets client?{' '}
            <Link to="/login" style={{ textDecoration: 'underline' }}>
              Inicia sessió
            </Link>{' '}
            o{' '}
            <Link to="/register" style={{ textDecoration: 'underline' }}>
              crea el teu compte
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
