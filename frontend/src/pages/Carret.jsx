import { useState } from 'react'

const articles = ['Bombeta LED', 'Filtre d’aixeta', 'Cinta aïllant']

export default function Carret() {
  const [quantitats, setQuantitats] = useState({})
  const total = Object.values(quantitats).reduce((suma, n) => suma + n, 0)

  function afegir(article) {
    setQuantitats(actuals => ({
      ...actuals,
      [article]: (actuals[article] || 0) + 1,
    }))
  }

  return (
    <section className="band pt-32">
      <div className="max-w-2xl">
        <h1 className="mb-6 text-4xl">Carret de demostració</h1>

        <ul className="tlist">
          {articles.map(article => (
            <li className="trow" key={article}>
              <span>{article}</span>
              <button
                type="button"
                className="btn btn-sand sm"
                aria-label={`Afegeix ${article}`}
                onClick={() => afegir(article)}
              >
                Afegeix
              </button>
            </li>
          ))}
        </ul>

        <details className="cond mt-6">
          <summary className="cursor-pointer font-semibold">
            Carret ({total})
          </summary>
          {total === 0 ? (
            <p className="mt-4">El carret és buit.</p>
          ) : (
            <ul className="mt-4">
              {Object.entries(quantitats).map(([article, quantitat]) => (
                <li key={article}>{article} × {quantitat}</li>
              ))}
            </ul>
          )}
        </details>
      </div>
    </section>
  )
}
