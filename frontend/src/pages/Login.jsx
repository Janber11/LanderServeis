import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Field from '../components/Field.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { errorMessage, fieldErrors } from '../api.js'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: (location.state && location.state.email) || '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const destination = location.state?.from === '/carret' ? '/carret' : '/'
  const registered = Boolean(location.state && location.state.registered)

  if (user) return <Navigate to={destination} replace />

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})
    setFormError('')
    setLoading(true)
    try {
      await login(form.email.trim(), form.password)
      navigate(destination, { replace: true })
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
        <h1 className="text-4xl text-bone">Inicia sessió</h1>
        <p className="mt-3 text-mutd">Accedeix al teu compte per gestionar les teves incidències.</p>

        {registered && (
          <p role="status" className="mt-6 rounded-xl border border-wa/60 bg-wa/15 px-4 py-3 text-sm text-bone">
            Compte creat correctament. Ja pots iniciar sessió.
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate={false}>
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
            label="Contrasenya"
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          {formError && (
            <p role="alert" className="rounded-xl border border-red-400/50 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              {formError}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn btn-sand w-full disabled:opacity-60">
            {loading ? 'Entrant…' : 'Entrar'}
          </button>
        </form>

        <p className="mt-6 text-sm text-mutd">
          Encara no tens compte?{' '}
          <Link to="/register" state={{ from: destination }} className="text-sand underline underline-offset-4">
            Registra’t
          </Link>
        </p>
      </div>
    </section>
  )
}
