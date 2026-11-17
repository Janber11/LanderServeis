import { Link } from 'react-router-dom'

const WHATSAPP = 'https://wa.me/34722430807'
const PHONE = 'tel:+34722430807'

const services = [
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
    items: [
      'Endolls i interruptors',
      'Punts de llum i làmpades',
      'Avaries i petites instal·lacions',
    ],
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
    items: [
      'Canvi de plat de dutxa i mampara',
      'Arranjaments de bany i cuina',
      'Repassos i acabats',
    ],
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

const steps = [
  {
    n: '01',
    title: 'Explica’ns què passa',
    text: 'Envia’ns una foto de l’avaria i la població per WhatsApp, o truca’ns.',
  },
  {
    n: '02',
    title: 'Et diem el preu',
    text: 'Et donem pressupost clar abans de tocar res.',
  },
  {
    n: '03',
    title: 'Ho deixem resolt',
    text: 'Venim a casa teva, fem la feina i ho deixem net.',
  },
]

export default function Home() {
  return (
    <>
      <section className="bg-[radial-gradient(ellipse_at_70%_40%,var(--color-lined),var(--color-ink)_65%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-36">
          <div>
            <p className="mb-6 flex items-center gap-3 text-sm font-semibold text-sand">
              <span className="h-px w-7 bg-sand" />
              Lampista al Vallès Occidental
            </p>
            <h1 className="font-wide text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              Més que reparacions. Tranquil·litat.
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone/75">
              Som el teu lampista de confiança al Vallès Occidental. Fuites, aixetes, desaigües,
              escalfadors, endolls o un moble per muntar: ens ho expliques, venim i ho deixem
              resolt.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-sand px-6 py-3.5 font-semibold text-ink transition hover:bg-sand2"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#3ccf78]" />
                Envia una foto per WhatsApp
              </a>
              <a
                href={PHONE}
                className="inline-flex items-center rounded-full border border-lined px-6 py-3.5 font-semibold text-bone transition hover:border-sand hover:text-sand"
              >
                Truca al 722 43 08 07
              </a>
            </div>
          </div>

          <div className="hidden flex-col items-center gap-6 md:flex">
            <span className="font-wide text-6xl font-extrabold tracking-wide">LANDER</span>
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-sand">
              Casa teva, sempre a punt
            </span>
          </div>
        </div>
      </section>

      <section id="serveis" className="scroll-mt-20 bg-bone py-24 text-ink">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-sand2">
            <span className="h-px w-7 bg-sand2" />
            Serveis
          </p>
          <h2 className="font-wide max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Un sol professional per a tota la casa
          </h2>
          <p className="mt-5 text-lg text-mut">
            Feina neta, preu clar abans de començar i sense sorpreses.
          </p>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <article key={s.title} className="rounded-3xl border border-line bg-paper p-7">
                <svg
                  viewBox="0 0 64 64"
                  className="mb-6 h-10 w-10 text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {s.icon}
                </svg>
                <h3 className="font-wide text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-mut">{s.text}</p>
                <ul className="mt-5 border-t border-line text-sm text-mut">
                  {s.items.map((item) => (
                    <li key={item} className="border-b border-line py-3 last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="com" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-sand">
            <span className="h-px w-7 bg-sand" />
            Com treballem
          </p>
          <h2 className="font-wide max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Arribem. Solucionem. Tu continues.
          </h2>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-3xl border border-lined bg-ink2 p-7">
                <span className="font-wide text-3xl font-extrabold text-sand">{s.n}</span>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-mutd">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-lined bg-ink2 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-wide text-3xl font-extrabold sm:text-4xl">
            Gestiona les teves incidències
          </h2>
          <p className="mt-4 text-lg text-mutd">
            Crea el teu compte i segueix cada avaria des del primer avís fins que queda resolta.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="rounded-full bg-sand px-6 py-3.5 font-semibold text-ink transition hover:bg-sand2"
            >
              Registra’t
            </Link>
            <Link
              to="/login"
              className="rounded-full border border-lined px-6 py-3.5 font-semibold text-bone transition hover:border-sand hover:text-sand"
            >
              Inicia sessió
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
