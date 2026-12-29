import { createClient } from '@supabase/supabase-js';

// Yalnızca sunucu kodundan (API rotaları) içe aktarılmalıdır.
// SUPABASE_SECRET_KEY, satır güvenliği politikalarını aşar; NEXT_PUBLIC_ öneki almamalıdır.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const key = process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabaseServer = url && key
  ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;
