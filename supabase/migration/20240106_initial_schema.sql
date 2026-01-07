-- 1. Create the Slots table (The Calendar)
CREATE TABLE slots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  start_time TIMESTAMPTZ NOT NULL,
  is_booked BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Create the Appointments table (The Bookings)
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID REFERENCES auth.users(id) NOT NULL, -- Links to Supabase Auth
  slot_id UUID REFERENCES slots(id) ON DELETE CASCADE, -- Links to the specific slot
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Enable Row Level Security (RLS)
-- This ensures patients can only see their own appointments
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Patients can view own appointments" 
ON appointments FOR SELECT 
USING (auth.uid() = patient_id);