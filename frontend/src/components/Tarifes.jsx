import { useMemo, useState } from 'react'
import { CATEGORIES, TARIFES } from '../data/tarifes.js'

const WHATSAPP = 'https://wa.me/34722430807'

// Minúscules i sense accents, perquè "desembus" trobi "desembús".
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default function Tarifes() {
  const [cat, setCat] = useState('all')
  const [term, setTerm] = useState('')
  const q = norm(term.trim())

  const groups = useMemo(
    () =>
      TARIFES.map((g) => ({
        ...g,
        rows: g.rows.filter((r) => {
          const inCat = cat === 'all' || g.cat === cat
          const text = [r.name, r.note, r.tag, r.price, r.unit].filter(Boolean).join(' ')
          return inCat && (!q || norm(text).includes(q))
        }),
      })).filter((g) => g.rows.length > 0),
    [cat, q],
  )

  return (
    <div className="tar">
      <div className="tar-main">
        <div className="tar-tools">
          <input
            type="search"
            className="tsearch"
            placeholder="Busca una feina (aixeta, WC, desembús…)"
            aria-label="Busca una feina (aixeta, WC, desembús…)"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <div className="chips">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip${cat === c.id ? ' on' : ''}`}
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tlist">
          {groups.map((g) => (
            <div className="tgroup" key={g.cat}>
              <h3>{g.title}</h3>
              <ul>
                {g.rows.map((r) => (
                  <li className="trow" key={r.name}>
                    <div>
                      <b>{r.name}</b>
                      {r.note && <small>{r.note}</small>}
                      {r.tag && <span className="tag">{r.tag}</span>}
                    </div>
                    <span className="price">
                      {r.price}
                      <i>{r.unit}</i>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {groups.length === 0 && (
            <p className="tnone">
              No trobem aquesta feina a la tarifa. Escriu-nos per WhatsApp i et fem pressupost.
            </p>
          )}
        </div>
        <p className="tvat">
          Preus amb IVA (21%) inclòs. Mà d’obra; el material es cobra a part, a preu de cost i amb
          tiquet, si no s’indica el contrari.
        </p>
      </div>

      <aside className="tar-side">
        <div className="cond">
          <h3>Com cobrem</h3>
          <ul>
            <li>Pressupost per escrit abans de començar. Qualsevol extra, només si l’acceptes.</li>
            <li>Material al preu de compra, amb tiquet i sense augment.</li>
            <li>Sense recàrrec per urgència.</li>
            <li>Garantia de 6 mesos de la mà d’obra.</li>
            <li>Dissabtes i festius només per acord previ, amb el preu informat abans.</li>
          </ul>
        </div>
        <div className="cond out">
          <h3>A pressupost</h3>
          <p>
            Electricitat (amb col·laborador habilitat), reformes de bany o cuina, canvi de banyera
            per dutxa, pintura, regates i picats, detecció de fuites amb equip especial, inspecció
            amb càmera, fuites dins de paret, trasllat de termos, calderes, grups de pressió i
            trituradors.
          </p>
          <a className="btn btn-sand" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <i className="dot" />
            Envia una foto per WhatsApp
          </a>
        </div>
      </aside>
    </div>
  )
}
