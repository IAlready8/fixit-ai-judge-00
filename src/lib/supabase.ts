import { createClient } from '@supabase/supabase-js';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name?: string;
          avatar_url?: string;
          created_at: string;
          updated_at: string;
          subscription_tier: 'free' | 'pro' | 'enterprise';
          credits_remaining: number;
          preferences: Record<string, any>;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string;
          avatar_url?: string;
          subscription_tier?: 'free' | 'pro' | 'enterprise';
          credits_remaining?: number;
          preferences?: Record<string, any>;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          avatar_url?: string;
          subscription_tier?: 'free' | 'pro' | 'enterprise';
          credits_remaining?: number;
          preferences?: Record<string, any>;
          updated_at?: string;
        };
      };
      judgments: {
        Row: {
          id: string;
          user_id: string;
          content: string;
          judge_persona: string;
          verdict: Record<string, any>;
          score: number;
          feedback: string[];
          improvements: string[];
          strengths: string[];
          processing_time: number;
          confidence: number;
          status: 'pending' | 'complete' | 'error';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          content: string;
          judge_persona: string;
          verdict?: Record<string, any>;
          score?: number;
          feedback?: string[];
          improvements?: string[];
          strengths?: string[];
          processing_time?: number;
          confidence?: number;
          status?: 'pending' | 'complete' | 'error';
        };
        Update: {
          verdict?: Record<string, any>;
          score?: number;
          feedback?: string[];
          improvements?: string[];
          strengths?: string[];
          processing_time?: number;
          confidence?: number;
          status?: 'pending' | 'complete' | 'error';
          updated_at?: string;
        };
      };
      judge_personas: {
        Row: {
          id: string;
          name: string;
          description: string;
          personality_traits: string[];
          expertise_areas: string[];
          strictness_level: number;
          response_style: 'brutal' | 'constructive' | 'encouraging';
          avatar_url?: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          personality_traits: string[];
          expertise_areas: string[];
          strictness_level: number;
          response_style: 'brutal' | 'constructive' | 'encouraging';
          avatar_url?: string;
          is_active?: boolean;
        };
        Update: {
          name?: string;
          description?: string;
          personality_traits?: string[];
          expertise_areas?: string[];
          strictness_level?: number;
          response_style?: 'brutal' | 'constructive' | 'encouraging';
          avatar_url?: string;
          is_active?: boolean;
        };
      };
      templates: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string;
          content_type: 'email' | 'blog' | 'social' | 'code' | 'presentation' | 'other';
          template_content: string;
          tags: string[];
          is_public: boolean;
          usage_count: number;
          rating: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          description: string;
          content_type: 'email' | 'blog' | 'social' | 'code' | 'presentation' | 'other';
          template_content: string;
          tags?: string[];
          is_public?: boolean;
          usage_count?: number;
          rating?: number;
        };
        Update: {
          name?: string;
          description?: string;
          content_type?: 'email' | 'blog' | 'social' | 'code' | 'presentation' | 'other';
          template_content?: string;
          tags?: string[];
          is_public?: boolean;
          usage_count?: number;
          rating?: number;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// TODO: optimization - Environment variables should be set in .env.local
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce'
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});

// 3-Step Authentication Helper Functions:
// Step 1: User authentication (signup/login/logout)
// Step 2: Profile management and user data operations
// Step 3: Real-time subscriptions and data synchronization

export const authHelpers = {
  // User Authentication
  async signUp(email: string, password: string, userData?: { full_name?: string }) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    });
    
    if (error) throw error;
    return data;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async resetPassword(email: string) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    });
    
    if (error) throw error;
    return data;
  },

  // Profile Management
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Database['public']['Tables']['profiles']['Update']) {
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Real-time Subscriptions
  subscribeToProfile(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`profile-${userId}`)
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'profiles',
          filter: `id=eq.${userId}`
        }, 
        callback
      )
      .subscribe();
  },

  subscribeToJudgments(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel(`judgments-${userId}`)
      .on('postgres_changes', 
        { 
          event: '*', 
          schema: 'public', 
          table: 'judgments',
          filter: `user_id=eq.${userId}`
        }, 
        callback
      )
      .subscribe();
  }
};

export const judgeHelpers = {
  // Judge Personas
  async getJudgePersonas() {
    const { data, error } = await supabase
      .from('judge_personas')
      .select('*')
      .eq('is_active', true)
      .order('name');
    
    if (error) throw error;
    return data;
  },

  // Judgment Operations
  async createJudgment(judgment: Database['public']['Tables']['judgments']['Insert']) {
    const { data, error } = await supabase
      .from('judgments')
      .insert(judgment)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateJudgment(id: string, updates: Database['public']['Tables']['judgments']['Update']) {
    const { data, error } = await supabase
      .from('judgments')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserJudgments(userId: string, limit = 20, offset = 0) {
    const { data, error } = await supabase
      .from('judgments')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    return data;
  }
};

export const templateHelpers = {
  // Template Operations
  async getTemplates(userId?: string, isPublic = false) {
    let query = supabase.from('templates').select('*');
    
    if (isPublic) {
      query = query.eq('is_public', true);
    } else if (userId) {
      query = query.eq('user_id', userId);
    }
    
    const { data, error } = await query.order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async createTemplate(template: Database['public']['Tables']['templates']['Insert']) {
    const { data, error } = await supabase
      .from('templates')
      .insert(template)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateTemplate(id: string, updates: Database['public']['Tables']['templates']['Update']) {
    const { data, error } = await supabase
      .from('templates')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteTemplate(id: string) {
    const { error } = await supabase
      .from('templates')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
}; // ✅
