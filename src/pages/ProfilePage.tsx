import { type FormEvent, useState } from 'react'
import { useAuth } from '../auth/authContext'
import { Card, ErrorText, Field, SubmitButton } from '../components/ui'
import type { Profile } from '../lib/database.types'
import { supabase } from '../lib/supabase'

const AVATARS = ['🦊', '🐼', '🦁', '🐸', '🐙', '🦄', '🐢', '🚀', '⚽', '🌈']

export default function ProfilePage() {
  const { profile } = useAuth()

  if (!profile) {
    return (
      <Card title="Profile">
        <p className="text-center text-slate-600">We couldn't load your profile. Please refresh.</p>
      </Card>
    )
  }
  // key: reset the form state if a different profile loads
  return <ProfileForm key={profile.id} profile={profile} />
}

function ProfileForm({ profile }: { profile: Profile }) {
  const { refreshProfile } = useAuth()
  const [displayName, setDisplayName] = useState(profile.display_name)
  const [avatar, setAvatar] = useState(profile.avatar ?? AVATARS[0])
  const [recoveryEmail, setRecoveryEmail] = useState(profile.recovery_email ?? '')
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSaved(false)
    setBusy(true)
    const { error } = await supabase
      .from('profiles')
      .update({
        display_name: displayName.trim() || profile.username,
        avatar,
        recovery_email: recoveryEmail.trim() || null,
      })
      .eq('id', profile.id)
    setBusy(false)
    if (error) {
      console.error(error)
      setError('Could not save. Please check the fields and try again.')
      return
    }
    setSaved(true)
    await refreshProfile()
  }

  return (
    <Card title={`${avatar} ${profile.display_name}`}>
      <div className="mb-6 flex justify-around rounded-2xl bg-brand-50 p-4 text-center">
        <div>
          <div className="text-sm text-slate-500">Username</div>
          <div className="font-bold">{profile.username}</div>
        </div>
        <div>
          <div className="text-sm text-slate-500">Points</div>
          <div className="text-2xl font-extrabold text-brand-600">⭐ {profile.total_points}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <ErrorText message={error} />
        {saved && <p className="mb-4 rounded-xl bg-green-50 px-4 py-2 text-green-700">Saved! ✅</p>}

        <fieldset className="mb-4">
          <legend className="mb-1 font-bold text-slate-700">Avatar</legend>
          <div className="flex flex-wrap gap-2">
            {AVATARS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAvatar(a)}
                aria-pressed={avatar === a}
                className={`rounded-xl border-2 p-2 text-2xl ${
                  avatar === a ? 'border-brand-500 bg-brand-50' : 'border-transparent'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </fieldset>

        <Field
          label="Your name"
          maxLength={40}
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <Field
          label="Grown-up's email (optional)"
          hint="Used to help if you forget your password"
          type="email"
          value={recoveryEmail}
          onChange={(e) => setRecoveryEmail(e.target.value)}
        />
        <SubmitButton busy={busy}>Save</SubmitButton>
      </form>
    </Card>
  )
}
