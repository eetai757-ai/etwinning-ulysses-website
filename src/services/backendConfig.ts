/**
 * Honest backend connectivity detection.
 * Reports LIVE ONLINE only when valid Supabase public environment variables are configured.
 */
export interface BackendStatus {
  mode: 'live' | 'local'
  provider: 'supabase' | 'indexeddb'
  urlConfigured: boolean
  label: string
}

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const supabaseKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey && supabaseUrl.startsWith('https://'))

export function getBackendStatus(): BackendStatus {
  if (isSupabaseConfigured) {
    return {
      mode: 'live',
      provider: 'supabase',
      urlConfigured: true,
      label: 'LIVE ONLINE',
    }
  }
  return {
    mode: 'local',
    provider: 'indexeddb',
    urlConfigured: false,
    label: 'LOCAL DEMONSTRATION MODE',
  }
}
