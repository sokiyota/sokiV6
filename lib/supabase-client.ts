import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  
  // Enhanced error checking with specific messages
  if (!url) {
    console.error('❌ SUPABASE ERROR: NEXT_PUBLIC_SUPABASE_URL is missing or empty')
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
  }
  
  if (!key) {
    console.error('❌ SUPABASE ERROR: NEXT_PUBLIC_SUPABASE_ANON_KEY is missing or empty')
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
  }
  
  // Log successful environment variable loading
  console.log('✅ Supabase client initialized with URL:', url.substring(0, 20) + '...')
  
  return createSupabaseClient<Database>(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    },
    global: {
      headers: {
        'X-Client-Info': 'sokiwrld-web'
      }
    },
    db: {
      schema: 'public'
    }
  })
}

export const supabase = createClient()
