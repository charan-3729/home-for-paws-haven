export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      adoption_applications: {
        Row: {
          address: string
          applicant_email: string
          applicant_name: string
          applicant_phone: string
          created_at: string
          dog_id: number
          dog_name: string
          has_pets: boolean
          has_yard: boolean
          housing_type: string
          id: string
          pet_experience: string | null
          reason_for_adoption: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address: string
          applicant_email: string
          applicant_name: string
          applicant_phone: string
          created_at?: string
          dog_id: number
          dog_name: string
          has_pets?: boolean
          has_yard?: boolean
          housing_type: string
          id?: string
          pet_experience?: string | null
          reason_for_adoption: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          applicant_email?: string
          applicant_name?: string
          applicant_phone?: string
          created_at?: string
          dog_id?: number
          dog_name?: string
          has_pets?: boolean
          has_yard?: boolean
          housing_type?: string
          id?: string
          pet_experience?: string | null
          reason_for_adoption?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      stray_dog_reports: {
        Row: {
          condition: string
          contact_email: string | null
          contact_name: string
          contact_phone: string
          created_at: string
          dog_color: string
          dog_description: string
          dog_size: string
          id: string
          location: string
          notes: string | null
          photo_urls: string[] | null
          reporter_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          condition: string
          contact_email?: string | null
          contact_name: string
          contact_phone: string
          created_at?: string
          dog_color: string
          dog_description: string
          dog_size: string
          id?: string
          location: string
          notes?: string | null
          photo_urls?: string[] | null
          reporter_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          condition?: string
          contact_email?: string | null
          contact_name?: string
          contact_phone?: string
          created_at?: string
          dog_color?: string
          dog_description?: string
          dog_size?: string
          id?: string
          location?: string
          notes?: string | null
          photo_urls?: string[] | null
          reporter_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      volunteer_applications: {
        Row: {
          address: string | null
          applicant_email: string
          applicant_name: string
          applicant_phone: string | null
          availability: string
          background_check_consent: boolean
          created_at: string
          date_of_birth: string | null
          emergency_contact_name: string
          emergency_contact_phone: string
          experience_with_animals: string | null
          id: string
          occupation: string | null
          status: string
          updated_at: string
          user_id: string | null
          volunteer_interests: string[]
        }
        Insert: {
          address?: string | null
          applicant_email: string
          applicant_name: string
          applicant_phone?: string | null
          availability: string
          background_check_consent?: boolean
          created_at?: string
          date_of_birth?: string | null
          emergency_contact_name: string
          emergency_contact_phone: string
          experience_with_animals?: string | null
          id?: string
          occupation?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          volunteer_interests?: string[]
        }
        Update: {
          address?: string | null
          applicant_email?: string
          applicant_name?: string
          applicant_phone?: string | null
          availability?: string
          background_check_consent?: boolean
          created_at?: string
          date_of_birth?: string | null
          emergency_contact_name?: string
          emergency_contact_phone?: string
          experience_with_animals?: string | null
          id?: string
          occupation?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
          volunteer_interests?: string[]
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
