import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { apiFetch } from '../api.js'

export default function Carret() {
  const { accessToken, logout } = useAuth()
  if (!accessToken) return <Navigate to="/login" replace state={{ from: '/carret' }} />
  return <Materials token={accessToken} logout={logout} />
}

function Materials({ token, logout }) {
  const [articles, setArticles] = useState([])
  const [quantitats, setQuantitats] = useState({})
  const [missatge, setMissatge] = useState('Carregant materials…')
  const [pendent, setPendent] = useState(false)
  const total = Object.values(quantitats).reduce((suma, n) => suma + n, 0)

  useEffect(() => {
    let actiu = true
    apiFetch('/api/cart', { token }).then(({ data }) => {
      if (actiu) {
        setArticles(data)
        setMissatge('')
      }
    }).catch(err => {
      if (!actiu) return
      if (err.status === 401) return logout()
      setMissatge(err.message)
    })
    return () => { actiu = false }
  }, [token, logout])

  async function canvia(article, canvi) {
    setPendent(true)
    try {
      const { data } = await apiFetch('/api/cart/validate', {
        method: 'POST',
        token,
        body: { id: article.id, quantity: (quantitats[article.id] || 0) + canvi },
      })
      setQuantitats(actuals => ({ ...actuals, [data.id]: data.quantity }))
      setMissatge(article.name + (canvi > 0 ? ' · Afegit al carret.' : ' · Unitat retirada.'))
    } catch (err) {
      if (err.status === 401) return logout()
      setMissatge(err.message)
    } finally {
      setPendent(false)
    }
  }

  return (
    <section className="band pt-32 bg-[var(--paper)]" id="carret">
      <div className="max-w-2xl">
        <p className="kicker">Demostració</p>
        <h1 className="mb-6 text-4xl">Materials per a la llar</h1>
        {articles.map(article => (
          <div className="flex items-center justify-between gap-3 border-t border-stone-300 py-4" key={article.id}>
            <div>
              <strong>{article.name}</strong>
              {article.stock <= 3 && (
                <p className="text-sm text-amber-900">
                  {article.stock === 1 ? 'Només queda 1 unitat' : article.stock ? 'Només queden ' + article.stock + ' unitats' : 'Esgotat'}
                </p>
              )}
            </div>
            <button className="btn btn-sand sm disabled:opacity-50" disabled={pendent || !article.stock}
              aria-label={'Afegeix ' + article.name} onClick={() => canvia(article, 1)}>
              Afegeix
            </button>
          </div>
        ))}
        <p role="status" className="min-h-9 text-sm">{missatge}</p>
        <details className="cond">
          <summary className="cursor-pointer font-semibold">Carret ({total})</summary>
          {!total && <p className="mt-4">El carret és buit.</p>}
          {articles.filter(a => quantitats[a.id]).map(article => (
            <div className="mt-3 flex justify-between gap-2" key={article.id}>
              <span>{article.name} × {quantitats[article.id]}</span>
              <button className="cursor-pointer underline" disabled={pendent}
                aria-label={'Treu una unitat de ' + article.name} onClick={() => canvia(article, -1)}>
                Treu
              </button>
            </div>
          ))}
        </details>
      </div>
    </section>
  )
}
