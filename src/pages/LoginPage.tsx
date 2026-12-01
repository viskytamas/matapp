import { type FormEvent, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/authContext'
import { Card, ErrorText, Field, SubmitButton } from '../components/ui'
import { supabase } from '../lib/supabase'
import { usernameToAuthEmail } from '../lib/username'

export default function LoginPage() {
  const { session } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/profile'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (session) return <Navigate to={from} replace />

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: usernameToAuthEmail(username),
      password,
    })
    setBusy(false)
    if (error) {
      setError('Wrong username or password. Try again!')
      return
    }
    navigate(from, { replace: true })
  }

  return (
    <Card title="Log in">
      <form onSubmit={handleSubmit}>
        <ErrorText message={error} />
        <Field
          label="Username"
          autoComplete="username"
          autoCapitalize="none"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <SubmitButton busy={busy}>Let's go!</SubmitButton>
      </form>
      <p className="mt-6 text-center text-slate-600">
        New here?{' '}
        <Link to="/signup" className="font-bold text-brand-600 underline">
          Create an account
        </Link>
      </p>
    </Card>
  )
}
