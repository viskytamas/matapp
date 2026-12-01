import type { ComponentProps, ReactNode } from 'react'

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-md">
      <h1 className="mb-6 text-center text-3xl font-extrabold text-brand-700">{title}</h1>
      {children}
    </section>
  )
}

export function Field({
  label,
  hint,
  ...input
}: { label: string; hint?: string } & ComponentProps<'input'>) {
  return (
    <label className="mb-4 block">
      <span className="mb-1 block font-bold text-slate-700">{label}</span>
      <input
        className="w-full rounded-xl border-2 border-brand-100 px-4 py-2 text-lg outline-none focus:border-brand-500"
        {...input}
      />
      {hint && <span className="mt-1 block text-sm text-slate-500">{hint}</span>}
    </label>
  )
}

export function SubmitButton({ busy, children }: { busy: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="mt-2 w-full rounded-full bg-sun-400 px-8 py-3 text-lg font-bold text-slate-900 shadow disabled:opacity-60"
    >
      {busy ? 'Please wait…' : children}
    </button>
  )
}

export function ErrorText({ message }: { message: string | null }) {
  if (!message) return null
  return <p className="mb-4 rounded-xl bg-red-50 px-4 py-2 text-red-700">{message}</p>
}
