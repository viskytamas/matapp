import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../auth/authContext'

/** Route guard: renders child routes only for signed-in users. */
export default function RequireAuth() {
  const { loading, session } = useAuth()
  const location = useLocation()

  if (loading) return <p className="text-center text-slate-500">Loading…</p>
  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
