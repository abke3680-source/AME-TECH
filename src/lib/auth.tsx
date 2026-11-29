import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase, secondarySupabase, isSupabaseConfigured } from './supabase'
import type { AppRole } from './types'

interface AuthState {
  session: Session | null
  roles: AppRole[]
  loading: boolean
  isAdmin: boolean
  hasRole: (role: AppRole) => boolean
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
  /** Crée un compte administrateur (appel réservé au super administrateur). */
  createAdmin: (email: string, password: string, fullName: string, role: AppRole) => Promise<{ error: string | null }>
  removeRole: (userId: string, role: AppRole) => Promise<{ error: string | null }>
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [roles, setRoles] = useState<AppRole[]>([])
  const [loading, setLoading] = useState(true)

  const loadRoles = useCallback(async (s: Session | null) => {
    if (!s || !supabase) {
      setRoles([])
      return
    }
    const { data, error } = await supabase.from('user_roles').select('role').eq('user_id', s.user.id)
    if (error) {
      setRoles([])
      return
    }
    setRoles((data ?? []).map((r) => r.role as AppRole))
  }, [])

  useEffect(() => {
    let cancelled = false
    async function init() {
      if (!isSupabaseConfigured || !supabase) {
        setLoading(false)
        return
      }
      const { data } = await supabase.auth.getSession()
      if (cancelled) return
      setSession(data.session)
      await loadRoles(data.session)
      setLoading(false)
    }
    init()
    if (!supabase) return
    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, s) => {
      setSession(s)
      await loadRoles(s)
      setLoading(false)
    })
    return () => {
      cancelled = true
      listener.subscription.unsubscribe()
    }
  }, [loadRoles])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase n’est pas configuré.' }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error: error ? error.message : null }
  }, [])

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut()
    setRoles([])
  }, [])

  const createAdmin = useCallback(
    async (email: string, password: string, fullName: string, role: AppRole) => {
      if (!supabase || !secondarySupabase) return { error: 'Supabase n’est pas configuré.' }
      const { data, error } = await secondarySupabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      })
      if (error) return { error: error.message }
      if (!data.user) return { error: 'Compte non créé.' }
      const { error: roleError } = await supabase.from('user_roles').insert({ user_id: data.user.id, role })
      if (roleError) return { error: roleError.message }
      await supabase.from('profiles').upsert({ id: data.user.id, full_name: fullName })
      return { error: null }
    },
    []
  )

  const removeRole = useCallback(async (userId: string, role: AppRole) => {
    if (!supabase) return { error: 'Supabase n’est pas configuré.' }
    const { error } = await supabase.from('user_roles').delete().eq('user_id', userId).eq('role', role)
    if (session?.user.id === userId) {
      const { data } = await supabase.from('user_roles').select('role').eq('user_id', userId)
      setRoles((data ?? []).map((r) => r.role as AppRole))
    }
    return { error: error ? error.message : null }
  }, [session])

  const value = useMemo<AuthState>(() => {
    const hasRole = (role: AppRole) => roles.includes(role) || roles.includes('super_admin')
    return {
      session,
      roles,
      loading,
      isAdmin: roles.length > 0,
      hasRole,
      signIn,
      signOut,
      createAdmin,
      removeRole,
    }
  }, [session, roles, loading, signIn, signOut, createAdmin, removeRole])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth doit être utilisé dans <AuthProvider>')
  return ctx
}
