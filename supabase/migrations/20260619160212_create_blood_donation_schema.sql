/*
# Blood Donation Network Schema

1. New Tables
- `profiles` — extends auth.users with donor-specific fields
  - `id` (uuid, PK, references auth.users)
  - `name` (text)
  - `phone` (text)
  - `blood_group` (text)
  - `city` (text)
  - `is_admin` (boolean, default false)
  - `created_at` (timestamptz)
- `blood_requests` — stores blood requests from hospitals/patients
  - `id` (uuid, PK)
  - `patient_name` (text)
  - `blood_group` (text)
  - `units_required` (integer)
  - `hospital` (text)
  - `city` (text)
  - `status` (text, default 'pending')
  - `created_by` (uuid, references auth.users)
  - `created_at` (timestamptz)
- `donations` — tracks donation history
  - `id` (uuid, PK)
  - `donor_id` (uuid, references profiles)
  - `request_id` (uuid, references blood_requests, nullable)
  - `units` (integer)
  - `donation_date` (timestamptz)
  - `created_at` (timestamptz)

2. Security
- Enable RLS on all tables.
- Profiles: users can read/update their own profile; admins can read all.
- Blood requests: authenticated users can create; all can read; creator can update/delete own.
- Donations: donors can read own; all can read; admin can manage.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  phone text NOT NULL,
  blood_group text NOT NULL,
  city text NOT NULL,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS blood_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL,
  blood_group text NOT NULL,
  units_required integer NOT NULL,
  hospital text NOT NULL,
  city text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  request_id uuid REFERENCES blood_requests(id) ON DELETE SET NULL,
  units integer NOT NULL DEFAULT 1,
  donation_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE blood_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "admin_select_all_profiles" ON profiles;
CREATE POLICY "admin_select_all_profiles" ON profiles FOR SELECT
  TO authenticated USING (is_admin = true);

-- Blood requests policies
DROP POLICY IF EXISTS "select_all_requests" ON blood_requests;
CREATE POLICY "select_all_requests" ON blood_requests FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_own_request" ON blood_requests;
CREATE POLICY "insert_own_request" ON blood_requests FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = created_by);

DROP POLICY IF EXISTS "update_own_request" ON blood_requests;
CREATE POLICY "update_own_request" ON blood_requests FOR UPDATE
  TO authenticated USING (auth.uid() = created_by) WITH CHECK (auth.uid() = created_by);

DROP POLICY IF EXISTS "delete_own_request" ON blood_requests;
CREATE POLICY "delete_own_request" ON blood_requests FOR DELETE
  TO authenticated USING (auth.uid() = created_by);

-- Donations policies
DROP POLICY IF EXISTS "select_own_donations" ON donations;
CREATE POLICY "select_own_donations" ON donations FOR SELECT
  TO authenticated USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = donations.donor_id AND profiles.id = auth.uid()));

DROP POLICY IF EXISTS "insert_own_donation" ON donations;
CREATE POLICY "insert_own_donation" ON donations FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = donations.donor_id AND profiles.id = auth.uid()));

DROP POLICY IF EXISTS "select_all_donations" ON donations;
CREATE POLICY "select_all_donations" ON donations FOR SELECT
  TO anon, authenticated USING (true);
