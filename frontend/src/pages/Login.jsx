import { useState } from 'react'
import { Link } from 'react-router-dom'
import Field from '../components/Field.jsx'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section className="mx-auto flex max-w-md items-center px-6 py-20">
      <div className="w-full rounded-3xl border border-lined bg-ink2 p-8">
        <h1 className="font-wide text-3xl font-extrabold">Inicia sessió</h1>
        <p className="mt-2 text-mutd">Accedeix al teu compte de client.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Field
            label="Correu electrònic"
            id="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
          />
          <Field
            label="Contrasenya"
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={form.password}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="w-full rounded-full bg-sand px-6 py-3.5 font-semibold text-ink transition hover:bg-sand2"
          >
            Entrar
          </button>
        </form>

        {sent && (
          <p className="mt-5 rounded-xl border border-sand/40 bg-sand/10 px-4 py-3 text-sm text-sand">
            Dades correctes. La connexió amb l’API es farà a la propera sessió.
          </p>
        )}

        <p className="mt-6 text-sm text-mutd">
          Encara no tens compte?{' '}
          <Link to="/register" className="text-sand hover:underline">
            Registra’t
          </Link>
        </p>
      </div>
    </section>
  )
}
