import { createClient } from '@supabase/supabase-js'

// Mengambil variabel dari file .env
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string

// Inisialisasi client Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)