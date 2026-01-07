
import { createClient } from '@supabase/supabase-js';

// Ganti dengan URL dan Anon Key dari dashboard Supabase Anda
// Untuk keperluan demo, kita asumsikan variabel ini ada di environment
const supabaseUrl = (window as any).env?.SUPABASE_URL || 'https://your-project-url.supabase.co';
const supabaseAnonKey = (window as any).env?.SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Struktur Tabel 'companies' yang disarankan:
 * id: uuid (primary key)
 * name: text
 * full_address: text
 * city: text
 * phone: text
 * email: text
 * sector: text
 * pic_name: text
 * pic_phone: text
 * created_at: timestamptz
 */
