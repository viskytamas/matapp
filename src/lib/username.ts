// Kids sign in with a username. Supabase Auth needs an email, so each username
// maps to a synthetic address on a domain we own (no mail is ever sent there).
const AUTH_EMAIL_DOMAIN = 'matapp.tzkvar.site'

export const USERNAME_PATTERN = /^[a-z0-9_]{3,20}$/

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase()
}

export function usernameToAuthEmail(username: string): string {
  return `${normalizeUsername(username)}@${AUTH_EMAIL_DOMAIN}`
}
