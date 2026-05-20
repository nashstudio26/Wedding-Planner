import { createClient } from '@supabase/supabase-js';

// Support both VITE_ and NEXT_PUBLIC_ (Vercel) prefixes
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase credentials missing! Check environment variables.');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
