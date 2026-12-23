import { createContext, useContext, type ReactNode } from 'react'
import { getCurrentUser } from '../services/api'
import type { User } from '../types/content'
import { useLive } from './useLive'

interface AuthState {
  user: User | null
  loading: boolean
}

const AuthContext = createContext<AuthState>({ user: null, loading: true })

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data, loading } = useLive(getCurrentUser, ['session', 'users'])
  return <AuthContext.Provider value={{ user: data ?? null, loading }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
