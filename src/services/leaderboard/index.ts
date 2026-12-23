import { localProvider } from './local'
import { supabaseConfigured, supabaseProvider } from './supabase'
import type { LeaderboardProvider } from './types'

export { aggregate, isValidNickname } from './aggregate'
export type { LeaderboardRow, QuestionStats, QuizResult } from './types'
export { localProvider, supabaseConfigured, supabaseProvider }

/**
 * Chooses the provider. The online provider is only *attempted* when the public Supabase variables are set;
 * the UI shows "LIVE ONLINE" only after a real request has succeeded (see useLeaderboard).
 */
export const preferredProvider: LeaderboardProvider = supabaseConfigured ? supabaseProvider : localProvider
