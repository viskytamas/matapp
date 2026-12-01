import { Link, Outlet } from 'react-router'

const YEAR = new Date().getFullYear()

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-white shadow-sm">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-2xl font-extrabold text-brand-600">
            🧮 Matapp
          </Link>
          {/* Auth links (Login / Profile) will go here */}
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
