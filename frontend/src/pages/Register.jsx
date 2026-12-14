import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Field from '../components/Field.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { errorMessage, fieldErrors } from '../api.js'

export default function Register() {
  const { user, register } = useAuth()
  const { state } = useLocation()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) return <Navigate to="/" replace />

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setFormError('')

    if (form.password !== form.confirm) {
      setErrors({ confirm: 'Les contrasenyes no coincideixen.' })
      return
    }

    // El telèfon és opcional: només s'envia si s'ha escrit.
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
    }
    if (form.phone.trim()) payload.phone = form.phone.trim()

    setLoading(true)
    try {
      await register(payload)
      navigate('/login', { replace: true, state: { registered: true, from: state?.from, email: payload.email } })
    } catch (err) {
      setErrors(fieldErrors(err))
      setFormError(errorMessage(err))
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen bg-ink px-5 pb-24 pt-32">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-lined bg-ink2 p-8 sm:p-10">
        <p className="kicker">Àrea de clients</p>
        <h1 className="text-4xl text-bone">Crea el teu compte</h1>
        <p className="mt-3 text-mutd">Gestiona les teves incidències en un sol lloc.</p>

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
            error={errors.name}
          />
          <Field
            label="Correu electrònic"
            id="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Field
            label="Telèfon (opcional)"
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="6XX XX XX XX"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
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
            error={errors.password}
          />
          <Field
            label="Repeteix la contrasenya"
            id="confirm"
            type="password"
            autoComplete="new-password"
            required
            value={form.confirm}
            onChange={handleChange}
            error={errors.confirm}
          />

          {formError && (
            <p role="alert" className="rounded-xl border border-red-400/50 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              {formError}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn btn-sand w-full disabled:opacity-60">
            {loading ? 'Creant el compte…' : 'Crear compte'}
          </button>
        </form>

        <p className="mt-6 text-sm text-mutd">
          Ja tens compte?{' '}
          <Link to="/login" state={{ from: state?.from }} className="text-sand underline underline-offset-4">
            Inicia sessió
          </Link>
        </p>
      </div>
    </section>
  )
}
