import type { Session } from '@supabase/supabase-js'
import { type ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import type { Profile } from '../lib/database.types'
import { supabase } from '../lib/supabase'
import { AuthContext, type AuthState } from './authContext'

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [sessionLoading, setSessionLoading] = useState(true)
  const [profile, setProfile] = useState<Profile | null>(null)
  // Which user the current `profile` value was fetched for (null = none yet).
  const [profileFor, setProfileFor] = useState<string | null>(null)

  const userId = session?.user.id ?? null

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setSessionLoading(false)
    })
    // Keep this callback synchronous: awaiting Supabase calls inside it can deadlock.
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const fetchProfile = useCallback(async (id: string) => {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', id).maybeSingle()
    if (error) console.error('Failed to load profile', error)
    return data
  }, [])

  useEffect(() => {
    if (!userId) return
    let cancelled = false
    void fetchProfile(userId).then((data) => {
      if (cancelled) return
      setProfile(data)
      setProfileFor(userId)
    })
    return () => {
      cancelled = true
    }
  }, [userId, fetchProfile])

  const value = useMemo<AuthState>(
    () => ({
      loading: sessionLoading || (userId !== null && profileFor !== userId),
      session,
      profile: userId !== null && profileFor === userId ? profile : null,
      refreshProfile: async () => {
        if (!userId) return
        setProfile(await fetchProfile(userId))
      },
      signOut: async () => {
        await supabase.auth.signOut()
      },
    }),
    [sessionLoading, session, profile, profileFor, userId, fetchProfile],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
