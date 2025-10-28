import { createClient } from '@supabase/supabase-js'
import type { Database } from './types'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Helper function to log activity
export async function logActivity(
  activityType: string,
  description: string,
  userId?: string
) {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase.from('activity_log').insert({
      activity_type: activityType,
      description,
      user_id: userId || user?.id || null,
    } as any)
    if (error) console.error('Activity logging error:', error)
  } catch (err) {
    console.error('Activity logging failed:', err)
  }
}
