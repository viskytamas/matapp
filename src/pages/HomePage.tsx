export default function HomePage() {
  return (
    <section className="rounded-3xl bg-white p-8 text-center shadow-md">
      <h1 className="text-4xl font-extrabold text-brand-700">Welcome to Matapp!</h1>
      <p className="mt-4 text-lg text-slate-600">
        Practice math, answer questions, and collect points. ⭐
      </p>
      <button
        type="button"
        disabled
        className="mt-8 rounded-full bg-sun-400 px-8 py-3 text-lg font-bold text-slate-900 shadow disabled:opacity-60"
      >
        Start a quiz (coming soon)
      </button>
    </section>
  )
}
