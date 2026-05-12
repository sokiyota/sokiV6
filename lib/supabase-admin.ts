import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database';

export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  // Enhanced error checking with specific messages
  if (!url) {
    console.error('❌ SUPABASE ADMIN ERROR: NEXT_PUBLIC_SUPABASE_URL is missing or empty');
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable');
  }

  if (!key) {
    console.error('❌ SUPABASE ADMIN ERROR: SUPABASE_SERVICE_ROLE_KEY is missing or empty');
    throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable');
  }

  // Log successful admin client initialization
  console.log('✅ Supabase admin client initialized with URL:', url.substring(0, 20) + '...');

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false, // Admin operations shouldn't persist sessions
      autoRefreshToken: false
    },
    global: {
      headers: {
        'X-Client-Info': 'sokiwrld-admin'
      }
    },
    db: {
      schema: 'public'
    }
  });
}
