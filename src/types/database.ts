// Database type definitions for scalability and type safety
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          subscription_tier: 'free' | 'pro' | 'enterprise'
          credits_remaining: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'pro' | 'enterprise'
          credits_remaining?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'pro' | 'enterprise'
          credits_remaining?: number
          updated_at?: string
        }
      }
      judge_sessions: {
        Row: {
          id: string
          user_id: string
          content_type: 'text' | 'image' | 'pdf' | 'url' | 'design'
          content_data: string
          judge_persona: string
          framework_used: string
          score: number
          feedback: string
          improvements: string[]
          status: 'pending' | 'processing' | 'completed' | 'failed'
          created_at: string
          completed_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          content_type: 'text' | 'image' | 'pdf' | 'url' | 'design'
          content_data: string
          judge_persona: string
          framework_used: string
          score?: number
          feedback?: string
          improvements?: string[]
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          created_at?: string
          completed_at?: string | null
        }
        Update: {
          score?: number
          feedback?: string
          improvements?: string[]
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          completed_at?: string | null
        }
      }
      custom_judges: {
        Row: {
          id: string
          user_id: string
          name: string
          persona_description: string
          expertise_areas: string[]
          evaluation_criteria: string[]
          is_public: boolean
          usage_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          persona_description: string
          expertise_areas: string[]
          evaluation_criteria: string[]
          is_public?: boolean
          usage_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          persona_description?: string
          expertise_areas?: string[]
          evaluation_criteria?: string[]
          is_public?: boolean
          usage_count?: number
          updated_at?: string
        }
      }
    }
  }
}

// Judge configuration types for optimization
export interface JudgePersona {
  id: string
  name: string
  description: string
  expertise: string[]
  frameworks: string[]
  icon: string
  color: string
}

export interface JudgeSession {
  id: string
  contentType: Database['public']['Tables']['judge_sessions']['Row']['content_type']
  content: string
  persona: JudgePersona
  framework: string
  score?: number
  feedback?: string
  improvements?: string[]
  status: Database['public']['Tables']['judge_sessions']['Row']['status']
  createdAt: string
  completedAt?: string
}
