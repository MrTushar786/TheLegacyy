-- Create the bookings table
CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending'
);

-- Enable Row Level Security (RLS)
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anybody to insert (for public bookings)
CREATE POLICY "Allow public insert" ON bookings FOR INSERT WITH CHECK (true);

-- Create policy to allow public select (so admin panel can see them)
CREATE POLICY "Allow public select" ON bookings FOR SELECT USING (true);

-- Create policy to allow public update (for changing status)
CREATE POLICY "Allow public update" ON bookings FOR UPDATE USING (true);

-- Create policy to allow public delete
CREATE POLICY "Allow public delete" ON bookings FOR DELETE USING (true);
