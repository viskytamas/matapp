// Generated from the Supabase schema (public). Regenerate after migrations
// (Supabase MCP `generate_typescript_types` or `supabase gen types typescript`).

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '17.1'
  }
  public: {
    Tables: {
      profiles: {
        Row: {
          avatar: string | null
          created_at: string
          display_name: string
          id: string
          recovery_email: string | null
          total_points: number
          updated_at: string
          username: string
        }
        Insert: {
          avatar?: string | null
          created_at?: string
          display_name: string
          id: string
          recovery_email?: string | null
          total_points?: number
          updated_at?: string
          username: string
        }
        Update: {
          avatar?: string | null
          created_at?: string
          display_name?: string
          id?: string
          recovery_email?: string | null
          total_points?: number
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_username_available: { Args: { p_username: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Profile = Database['public']['Tables']['profiles']['Row']
