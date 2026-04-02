export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

/** Course registration schema — see sql/course_registration/001_schema.sql and data/course_registration/*.csv */
export type Database = {
  public: {
    Tables: {
      course_sections: {
        Row: {
          id: number;
          course_id: number;
          term: string;
          section_code: string;
          schedule: string | null;
          capacity: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          course_id: number;
          term: string;
          section_code: string;
          schedule?: string | null;
          capacity: number;
          created_at?: string;
        };
        Update: {
          id?: number;
          course_id?: number;
          term?: string;
          section_code?: string;
          schedule?: string | null;
          capacity?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "course_sections_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ];
      };
      courses: {
        Row: {
          id: number;
          code: string;
          title: string;
          description: string | null;
          instructor_id: number;
          credits: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          code: string;
          title: string;
          description?: string | null;
          instructor_id: number;
          credits: number;
          created_at?: string;
        };
        Update: {
          id?: number;
          code?: string;
          title?: string;
          description?: string | null;
          instructor_id?: number;
          credits?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "courses_instructor_id_fkey";
            columns: ["instructor_id"];
            isOneToOne: false;
            referencedRelation: "instructors";
            referencedColumns: ["id"];
          },
        ];
      };
      enrollments: {
        Row: {
          id: number;
          student_id: number;
          section_id: number;
          enrolled_at: string;
          grade: string | null;
        };
        Insert: {
          id?: number;
          student_id: number;
          section_id: number;
          enrolled_at?: string;
          grade?: string | null;
        };
        Update: {
          id?: number;
          student_id?: number;
          section_id?: number;
          enrolled_at?: string;
          grade?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "enrollments_section_id_fkey";
            columns: ["section_id"];
            isOneToOne: false;
            referencedRelation: "course_sections";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "enrollments_student_id_fkey";
            columns: ["student_id"];
            isOneToOne: false;
            referencedRelation: "students";
            referencedColumns: ["id"];
          },
        ];
      };
      instructors: {
        Row: {
          id: number;
          name: string;
          email: string;
          department: string | null;
          created_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          email: string;
          department?: string | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          email?: string;
          department?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      students: {
        Row: {
          id: number;
          name: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          email: string;
          created_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          email?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
