/*
  # Create Land Parcels Schema for Mauritius Unused Land

  1. New Tables
    - `land_parcels`
      - `id` (uuid, primary key) - Unique identifier for each land parcel
      - `parcel_name` (text) - Name or identifier of the land parcel
      - `region` (text) - Region in Mauritius (e.g., Port Louis, Flacq, etc.)
      - `area_sqm` (numeric) - Area in square meters
      - `land_type` (text) - Type of land (unused, previously sugarcane, etc.)
      - `is_unused` (boolean) - Whether the land is currently unused
      - `geometry` (jsonb) - GeoJSON polygon coordinates for the parcel boundaries
      - `center_lat` (numeric) - Latitude of parcel center for map display
      - `center_lng` (numeric) - Longitude of parcel center for map display
      - `created_at` (timestamptz) - Record creation timestamp

    - `land_owners`
      - `id` (uuid, primary key) - Unique identifier for each owner
      - `parcel_id` (uuid, foreign key) - Reference to land parcel
      - `owner_name` (text) - Name of the land owner
      - `contact_phone` (text) - Phone contact
      - `contact_email` (text) - Email contact
      - `ownership_percentage` (numeric) - Percentage of ownership (for shared parcels)
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on both tables
    - Add public read policies (land data is public information)
    - Only authenticated users can modify data

  3. Indexes
    - Index on `is_unused` for filtering unused parcels
    - Index on `region` for regional queries
    - Index on `parcel_id` in land_owners for efficient joins

  4. Notes
    - Coordinates are stored in WGS84 format (standard for Google Maps)
    - Mauritius is approximately centered at -20.2, 57.5
    - Multiple owners can be associated with a single parcel
*/

-- Create land_parcels table
CREATE TABLE IF NOT EXISTS land_parcels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parcel_name text NOT NULL,
  region text NOT NULL,
  area_sqm numeric NOT NULL DEFAULT 0,
  land_type text NOT NULL DEFAULT 'unused',
  is_unused boolean NOT NULL DEFAULT true,
  geometry jsonb,
  center_lat numeric NOT NULL,
  center_lng numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create land_owners table
CREATE TABLE IF NOT EXISTS land_owners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parcel_id uuid NOT NULL REFERENCES land_parcels(id) ON DELETE CASCADE,
  owner_name text NOT NULL,
  contact_phone text,
  contact_email text,
  ownership_percentage numeric DEFAULT 100,
  created_at timestamptz DEFAULT now()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_land_parcels_unused ON land_parcels(is_unused);
CREATE INDEX IF NOT EXISTS idx_land_parcels_region ON land_parcels(region);
CREATE INDEX IF NOT EXISTS idx_land_owners_parcel ON land_owners(parcel_id);

-- Enable Row Level Security
ALTER TABLE land_parcels ENABLE ROW LEVEL SECURITY;
ALTER TABLE land_owners ENABLE ROW LEVEL SECURITY;

-- Policies for land_parcels (public read access)
CREATE POLICY "Anyone can view land parcels"
  ON land_parcels FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert land parcels"
  ON land_parcels FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update land parcels"
  ON land_parcels FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete land parcels"
  ON land_parcels FOR DELETE
  TO authenticated
  USING (true);

-- Policies for land_owners (public read access)
CREATE POLICY "Anyone can view land owners"
  ON land_owners FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert land owners"
  ON land_owners FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update land owners"
  ON land_owners FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete land owners"
  ON land_owners FOR DELETE
  TO authenticated
  USING (true);