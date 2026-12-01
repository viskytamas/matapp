import { type FormEvent, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useAuth } from '../auth/authContext'
import { Card, ErrorText, Field, SubmitButton } from '../components/ui'
import { supabase } from '../lib/supabase'
import { normalizeUsername, USERNAME_PATTERN, usernameToAuthEmail } from '../lib/username'

const MIN_PASSWORD = 6

export default function SignupPage() {
  const { session } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [password, setPassword] = useState('')
  const [recoveryEmail, setRecoveryEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (session) return <Navigate to="/profile" replace />

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)

    const name = normalizeUsername(username)
    if (!USERNAME_PATTERN.test(name)) {
      setError('Username: 3–20 characters, only letters, numbers and _')
      return
    }
    if (password.length < MIN_PASSWORD) {
      setError(`Password must be at least ${MIN_PASSWORD} characters.`)
      return
    }

    setBusy(true)
    try {
      const { data: available, error: rpcError } = await supabase.rpc('is_username_available', {
        p_username: name,
      })
      if (rpcError) throw rpcError
      if (!available) {
        setError('That username is taken. Try another one!')
        return
      }

      const { error: signUpError } = await supabase.auth.signUp({
        email: usernameToAuthEmail(name),
        password,
        options: {
          data: {
            username: name,
            display_name: displayName.trim() || name,
            recovery_email: recoveryEmail.trim() || null,
          },
        },
      })
      if (signUpError) throw signUpError
      navigate('/profile', { replace: true })
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title="Create an account">
      <form onSubmit={handleSubmit}>
        <ErrorText message={error} />
        <Field
          label="Username"
          hint="You'll use this to log in. Letters, numbers and _"
          autoComplete="username"
          autoCapitalize="none"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Field
          label="Your name"
          hint="Shown on your profile"
          maxLength={40}
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <Field
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={MIN_PASSWORD}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Field
          label="Grown-up's email (optional)"
          hint="Helps if you forget your password"
          type="email"
          autoComplete="email"
          value={recoveryEmail}
          onChange={(e) => setRecoveryEmail(e.target.value)}
        />
        <SubmitButton busy={busy}>Sign up</SubmitButton>
      </form>
      <p className="mt-6 text-center text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-bold text-brand-600 underline">
          Log in
        </Link>
      </p>
    </Card>
  )
}
