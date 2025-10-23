import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface LandParcel {
  id: string;
  parcel_name: string;
  region: string;
  area_sqm: number;
  land_type: string;
  is_unused: boolean;
  geometry: any;
  center_lat: number;
  center_lng: number;
  created_at: string;
}

export interface LandOwner {
  id: string;
  parcel_id: string;
  owner_name: string;
  contact_phone: string | null;
  contact_email: string | null;
  ownership_percentage: number;
  created_at: string;
}
