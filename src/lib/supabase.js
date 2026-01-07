import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient("https://ganufymbfeobuthksyfx.supabase.co", "sb_publishable_NBHKvlKgkwS0AW-MsFtYpg_JKG0JapI");