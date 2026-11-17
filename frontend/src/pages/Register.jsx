import { useState } from 'react'
import { Link } from 'react-router-dom'
import Field from '../components/Field.jsx'

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  })
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) {
      setError('Les contrasenyes no coincideixen.')
      return
    }
    setSent(true)
  }

  return (
    <section className="mx-auto flex max-w-md items-center px-6 py-20">
      <div className="w-full rounded-3xl border border-lined bg-ink2 p-8">
        <h1 className="font-wide text-3xl font-extrabold">Crea el teu compte</h1>
        <p className="mt-2 text-mutd">Gestiona les teves incidències en un sol lloc.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Field
            label="Nom"
            id="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            value={form.name}
            onChange={handleChange}
          />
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
            label="Telèfon (opcional)"
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="722 43 08 07"
            value={form.phone}
            onChange={handleChange}
          />
          <Field
            label="Contrasenya (mínim 12 caràcters)"
            id="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={12}
            maxLength={72}
            value={form.password}
            onChange={handleChange}
          />
          <Field
            label="Repeteix la contrasenya"
            id="confirm"
            type="password"
            autoComplete="new-password"
            required
            value={form.confirm}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="w-full rounded-full bg-sand px-6 py-3.5 font-semibold text-ink transition hover:bg-sand2"
          >
            Crear compte
          </button>
        </form>

        {error && (
          <p className="mt-5 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        )}
        {sent && (
          <p className="mt-5 rounded-xl border border-sand/40 bg-sand/10 px-4 py-3 text-sm text-sand">
            Dades correctes. La connexió amb l’API es farà a la propera sessió.
          </p>
        )}

        <p className="mt-6 text-sm text-mutd">
          Ja tens compte?{' '}
          <Link to="/login" className="text-sand hover:underline">
            Inicia sessió
          </Link>
        </p>
      </div>
    </section>
  )
}
