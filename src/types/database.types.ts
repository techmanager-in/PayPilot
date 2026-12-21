export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          role: 'employee' | 'employer' | 'admin';
          account_status: 'active' | 'suspended';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: 'employee' | 'employer' | 'admin';
          account_status?: 'active' | 'suspended';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: 'employee' | 'employer' | 'admin';
          account_status?: 'active' | 'suspended';
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      employee_profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string | null;
          age: number | null;
          industry: string | null;
          past_experience: string | null;
          headline: string | null;
          bio: string | null;
          skills: string[];
          experience_years: number;
          expected_salary: number | null;
          currency: string;
          availability_status:
            | 'available'
            | 'open_to_offers'
            | 'hired'
            | 'unavailable';
          location: string | null;
          resume_path: string | null;
          is_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string;
          phone?: string | null;
          age?: number | null;
          industry?: string | null;
          past_experience?: string | null;
          headline?: string | null;
          bio?: string | null;
          skills?: string[];
          experience_years?: number;
          expected_salary?: number | null;
          currency?: string;
          availability_status?:
            | 'available'
            | 'open_to_offers'
            | 'hired'
            | 'unavailable';
          location?: string | null;
          resume_path?: string | null;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          phone?: string | null;
          age?: number | null;
          industry?: string | null;
          past_experience?: string | null;
          headline?: string | null;
          bio?: string | null;
          skills?: string[];
          experience_years?: number;
          expected_salary?: number | null;
          currency?: string;
          availability_status?:
            | 'available'
            | 'open_to_offers'
            | 'hired'
            | 'unavailable';
          location?: string | null;
          resume_path?: string | null;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'employee_profiles_id_fkey';
            columns: ['id'];
            isOneToOne: true;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      employer_profiles: {
        Row: {
          id: string;
          company_name: string;
          contact_name: string;
          website_url: string | null;
          industry: string | null;
          company_size: string | null;
          location: string | null;
          logo_path: string | null;
          is_verified: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          company_name?: string;
          contact_name?: string;
          website_url?: string | null;
          industry?: string | null;
          company_size?: string | null;
          location?: string | null;
          logo_path?: string | null;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_name?: string;
          contact_name?: string;
          website_url?: string | null;
          industry?: string | null;
          company_size?: string | null;
          location?: string | null;
          logo_path?: string | null;
          is_verified?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'employer_profiles_id_fkey';
            columns: ['id'];
            isOneToOne: true;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      hiring_requests: {
        Row: {
          id: string;
          employer_id: string;
          employee_id: string;
          job_title: string;
          contract_type: 'full_time' | 'part_time' | 'contract';
          offered_compensation: number;
          currency: string;
          message: string | null;
          status:
            | 'pending'
            | 'accepted'
            | 'rejected'
            | 'withdrawn'
            | 'completed';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employer_id: string;
          employee_id: string;
          job_title: string;
          contract_type?: 'full_time' | 'part_time' | 'contract';
          offered_compensation: number;
          currency?: string;
          message?: string | null;
          status?:
            | 'pending'
            | 'accepted'
            | 'rejected'
            | 'withdrawn'
            | 'completed';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employer_id?: string;
          employee_id?: string;
          job_title?: string;
          contract_type?: 'full_time' | 'part_time' | 'contract';
          offered_compensation?: number;
          currency?: string;
          message?: string | null;
          status?:
            | 'pending'
            | 'accepted'
            | 'rejected'
            | 'withdrawn'
            | 'completed';
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'hiring_requests_employer_id_fkey';
            columns: ['employer_id'];
            isOneToOne: false;
            referencedRelation: 'employer_profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'hiring_requests_employee_id_fkey';
            columns: ['employee_id'];
            isOneToOne: false;
            referencedRelation: 'employee_profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      admin_audit_logs: {
        Row: {
          id: string;
          admin_id: string;
          action: string;
          target_table: string;
          target_id: string;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          admin_id: string;
          action: string;
          target_table: string;
          target_id: string;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          admin_id?: string;
          action?: string;
          target_table?: string;
          target_id?: string;
          metadata?: Json;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'admin_audit_logs_admin_id_fkey';
            columns: ['admin_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      job_requirements: {
        Row: {
          id: string;
          employer_id: string;
          job_title: string;
          industry: string | null;
          experience_min: number;
          experience_max: number | null;
          age_min: number | null;
          age_max: number | null;
          salary_min: number | null;
          salary_max: number | null;
          currency: string;
          contract_type: 'full_time' | 'part_time' | 'contract';
          skills_required: string[];
          location: string | null;
          description: string | null;
          status: 'open' | 'matched' | 'closed';
          matched_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employer_id: string;
          job_title: string;
          industry?: string | null;
          experience_min?: number;
          experience_max?: number | null;
          age_min?: number | null;
          age_max?: number | null;
          salary_min?: number | null;
          salary_max?: number | null;
          currency?: string;
          contract_type?: 'full_time' | 'part_time' | 'contract';
          skills_required?: string[];
          location?: string | null;
          description?: string | null;
          status?: 'open' | 'matched' | 'closed';
          matched_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employer_id?: string;
          job_title?: string;
          industry?: string | null;
          experience_min?: number;
          experience_max?: number | null;
          age_min?: number | null;
          age_max?: number | null;
          salary_min?: number | null;
          salary_max?: number | null;
          currency?: string;
          contract_type?: 'full_time' | 'part_time' | 'contract';
          skills_required?: string[];
          location?: string | null;
          description?: string | null;
          status?: 'open' | 'matched' | 'closed';
          matched_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'job_requirements_employer_id_fkey';
            columns: ['employer_id'];
            isOneToOne: false;
            referencedRelation: 'employer_profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      messages: {
        Row: {
          id: string;
          sender_id: string;
          recipient_id: string;
          requirement_id: string | null;
          subject: string;
          body: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          sender_id: string;
          recipient_id: string;
          requirement_id?: string | null;
          subject: string;
          body: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          sender_id?: string;
          recipient_id?: string;
          requirement_id?: string | null;
          subject?: string;
          body?: string;
          is_read?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'messages_sender_id_fkey';
            columns: ['sender_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'messages_recipient_id_fkey';
            columns: ['recipient_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          body: string;
          link_href: string | null;
          related_requirement_id: string | null;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type?: string;
          title: string;
          body: string;
          link_href?: string | null;
          related_requirement_id?: string | null;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: string;
          title?: string;
          body?: string;
          link_href?: string | null;
          related_requirement_id?: string | null;
          is_read?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'notifications_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      employment_agreements: {
        Row: {
          id: string;
          employee_id: string;
          employee_name: string;
          father_name: string;
          employee_address: string;
          signature_place: string;
          signature_svg: string;
          agreement_version: string;
          accepted_terms: boolean;
          signed_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          employee_name: string;
          father_name: string;
          employee_address: string;
          signature_place: string;
          signature_svg: string;
          agreement_version?: string;
          accepted_terms?: boolean;
          signed_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          employee_name?: string;
          father_name?: string;
          employee_address?: string;
          signature_place?: string;
          signature_svg?: string;
          agreement_version?: string;
          accepted_terms?: boolean;
          signed_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'employment_agreements_employee_id_fkey';
            columns: ['employee_id'];
            isOneToOne: true;
            referencedRelation: 'employee_profiles';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      is_active_user: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      get_admin_dashboard_metrics: {
        Args: Record<PropertyKey, never>;
        Returns: {
          total_employees: number;
          verified_employees: number;
          available_employees: number;
          total_employers: number;
          verified_employers: number;
          total_hiring_requests: number;
          accepted_hires: number;
          recent_signups_30d: number;
          total_requirements: number;
          open_requirements: number;
          total_messages: number;
        }[];
      };
    };
    Enums: {
      user_role: 'employee' | 'employer' | 'admin';
      account_status: 'active' | 'suspended';
      availability_status:
        | 'available'
        | 'open_to_offers'
        | 'hired'
        | 'unavailable';
      contract_type: 'full_time' | 'part_time' | 'contract';
      hiring_status:
        | 'pending'
        | 'accepted'
        | 'rejected'
        | 'withdrawn'
        | 'completed';
      requirement_status: 'open' | 'matched' | 'closed';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
