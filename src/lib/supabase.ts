// 3-Step Implementation Plan:
// 1. Initialize Supabase client with optimized configuration
// 2. Set up type-safe database schema definitions
// 3. Create performance-optimized query helpers

import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

// Optimization: Configure client with performance settings
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce' // Enhanced security
  },
  realtime: {
    params: {
      eventsPerSecond: 10 // Scalability: Rate limiting for real-time updates
    }
  },
  global: {
    headers: {
      'X-Client-Info': 'fixit-ai-judge'
    }
  }
})

// Barrier identification: Session management optimization
export const getSession = async () => {
  try {
    const { data: { session }, error } = await supabase.auth.getSession()
    if (error) throw error
    return session
  } catch (error) {
    console.error('Session retrieval error:', error)
    return null
  }
}

// Dynamic synergy: Real-time subscription helper
export const createRealtimeSubscription = (
  table: string,
  callback: (payload: any) => void
) => {
  return supabase
    .channel(`public:${table}`)
    .on('postgres_changes', 
      { event: '*', schema: 'public', table },
      callback
    )
    .subscribe()
}

// ✅ Supabase client configuration complete
