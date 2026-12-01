import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold">Oops! Page not found.</h1>
      <Link to="/" className="mt-4 inline-block text-brand-600 underline">
        Back to home
      </Link>
    </section>
  )
}
