export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'vikas' | 'partner'
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          role: 'vikas' | 'partner'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: 'vikas' | 'partner'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      business_entities: {
        Row: {
          id: string
          name: string
          entity_type: string
          status: 'active' | 'inactive'
          description: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          entity_type: string
          status?: 'active' | 'inactive'
          description?: string | null
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          entity_type?: string
          status?: 'active' | 'inactive'
          description?: string | null
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      financial_snapshots: {
        Row: {
          id: string
          business_entity_id: string | null
          month: string
          cash_balance: number
          money_in: number
          money_out: number
          notes: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          business_entity_id?: string | null
          month: string
          cash_balance: number
          money_in: number
          money_out: number
          notes?: string | null
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          business_entity_id?: string | null
          month?: string
          cash_balance?: number
          money_in?: number
          money_out?: number
          notes?: string | null
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      income_pipeline: {
        Row: {
          id: string
          business_entity_id: string | null
          client_name: string
          description: string | null
          stage: 'prospect' | 'proposal' | 'contracted' | 'paid'
          estimated_value: number
          probability: number
          expected_close_date: string | null
          actual_close_date: string | null
          notes: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          business_entity_id?: string | null
          client_name: string
          description?: string | null
          stage?: 'prospect' | 'proposal' | 'contracted' | 'paid'
          estimated_value: number
          probability?: number
          expected_close_date?: string | null
          actual_close_date?: string | null
          notes?: string | null
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          business_entity_id?: string | null
          client_name?: string
          description?: string | null
          stage?: 'prospect' | 'proposal' | 'contracted' | 'paid'
          estimated_value?: number
          probability?: number
          expected_close_date?: string | null
          actual_close_date?: string | null
          notes?: string | null
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          business_entity_id: string | null
          title: string
          description: string | null
          status: 'in_progress' | 'blocked' | 'ready_to_ship' | 'revenue_generating' | 'completed'
          priority: number
          estimated_revenue: number | null
          revenue_timeframe: string | null
          time_invested_hours: number
          blockers: string | null
          partner_notes: string | null
          partner_priority: number | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          business_entity_id?: string | null
          title: string
          description?: string | null
          status?: 'in_progress' | 'blocked' | 'ready_to_ship' | 'revenue_generating' | 'completed'
          priority?: number
          estimated_revenue?: number | null
          revenue_timeframe?: string | null
          time_invested_hours?: number
          blockers?: string | null
          partner_notes?: string | null
          partner_priority?: number | null
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          business_entity_id?: string | null
          title?: string
          description?: string | null
          status?: 'in_progress' | 'blocked' | 'ready_to_ship' | 'revenue_generating' | 'completed'
          priority?: number
          estimated_revenue?: number | null
          revenue_timeframe?: string | null
          time_invested_hours?: number
          blockers?: string | null
          partner_notes?: string | null
          partner_priority?: number | null
          created_by?: string
          created_at?: string
          updated_at?: string
        }
      }
      activity_log: {
        Row: {
          id: string
          activity_type: string
          description: string
          user_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          activity_type: string
          description: string
          user_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          activity_type?: string
          description?: string
          user_id?: string | null
          created_at?: string
        }
      }
      conversations: {
        Row: {
          id: string
          related_to_type: 'project' | 'income' | 'general'
          related_to_id: string | null
          question: string
          response: string | null
          asked_by: string
          responded_by: string | null
          resolved: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          related_to_type: 'project' | 'income' | 'general'
          related_to_id?: string | null
          question: string
          response?: string | null
          asked_by: string
          responded_by?: string | null
          resolved?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          related_to_type?: 'project' | 'income' | 'general'
          related_to_id?: string | null
          question?: string
          response?: string | null
          asked_by?: string
          responded_by?: string | null
          resolved?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
