import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-key";

export const supabase = createClient(supabaseUrl, supabaseKey);

// Types for our database
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  department?: string;
  about_role?: string;
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
  skills?: string[];
  link: string;
  salary?: string;
  job_type: string;
  is_remote: boolean;
  source: string;
  status: "pending" | "published" | "rejected";
  posted_at: string;
  seo_title?: string;
  meta_description?: string;
  slug?: string;
  json_ld?: string;
}

export interface Company {
  id: string;
  name: string;
  logo?: string;
  website?: string;
  description?: string;
  is_verified: boolean;
  job_count: number;
}
