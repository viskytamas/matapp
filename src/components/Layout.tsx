import { Link, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../auth/authContext'

const YEAR = new Date().getFullYear()

function AuthLinks() {
  const { loading, session, profile, signOut } = useAuth()
  const navigate = useNavigate()

  if (loading) return null
  if (!session) {
    return (
      <div className="flex items-center gap-4 font-bold">
        <Link to="/login" className="text-brand-600">
          Log in
        </Link>
        <Link to="/signup" className="rounded-full bg-sun-400 px-4 py-1.5 text-slate-900 shadow">
          Sign up
        </Link>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-4 font-bold">
      <Link to="/profile" className="text-brand-600">
        {profile?.avatar ?? '🙂'} {profile?.display_name ?? 'Profile'}
      </Link>
      <button
        type="button"
        className="text-slate-500"
        onClick={async () => {
          await signOut()
          navigate('/')
        }}
      >
        Log out
      </button>
    </div>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-white shadow-sm">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-2xl font-extrabold text-brand-600">
            🧮 Matapp
          </Link>
          <AuthLinks />
        </nav>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="py-4 text-center text-sm text-slate-500">
        © {YEAR} Matapp
      </footer>
    </div>
  )
}
