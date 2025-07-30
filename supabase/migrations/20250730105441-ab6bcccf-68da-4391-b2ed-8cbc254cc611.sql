-- Create sequence for order numbers
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'pharmacy',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create pharmacies table
CREATE TABLE IF NOT EXISTS public.pharmacies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  phone TEXT NOT NULL,
  license_number TEXT NOT NULL,
  niq_number TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create medications table
CREATE TABLE IF NOT EXISTS public.medications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT,
  manufacturer TEXT,
  din_number TEXT,
  unit_price NUMERIC,
  requires_refrigeration BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  pharmacy_id UUID NOT NULL,
  order_number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  priority TEXT NOT NULL DEFAULT 'normal',
  total_amount NUMERIC,
  delivery_address TEXT NOT NULL,
  delivery_city TEXT NOT NULL,
  delivery_postal_code TEXT NOT NULL,
  delivery_phone TEXT,
  requested_delivery_date DATE,
  special_instructions TEXT,
  prescription_url TEXT,
  requires_refrigeration BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL,
  medication_id UUID NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price NUMERIC NOT NULL,
  total_price NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create deliveries table
CREATE TABLE IF NOT EXISTS public.deliveries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID NOT NULL,
  driver_id UUID,
  vehicle_id TEXT,
  status TEXT NOT NULL DEFAULT 'assigned',
  estimated_delivery_time TIMESTAMP WITH TIME ZONE,
  actual_delivery_time TIMESTAMP WITH TIME ZONE,
  current_latitude NUMERIC,
  current_longitude NUMERIC,
  delivery_notes TEXT,
  signature_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pharmacies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for pharmacies
CREATE POLICY "Pharmacy users can view their own pharmacy" ON public.pharmacies
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Pharmacy users can insert their own pharmacy" ON public.pharmacies
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Pharmacy users can update their own pharmacy" ON public.pharmacies
  FOR UPDATE USING (auth.uid() = user_id);

-- Create RLS policies for medications
CREATE POLICY "Authenticated users can view medications" ON public.medications
  FOR SELECT USING (true);

-- Create RLS policies for orders
CREATE POLICY "Pharmacy can view their own orders" ON public.orders
  FOR SELECT USING (pharmacy_id IN (SELECT id FROM pharmacies WHERE user_id = auth.uid()));

CREATE POLICY "Pharmacy can create orders" ON public.orders
  FOR INSERT WITH CHECK (pharmacy_id IN (SELECT id FROM pharmacies WHERE user_id = auth.uid()));

CREATE POLICY "Pharmacy can update their own orders" ON public.orders
  FOR UPDATE USING (pharmacy_id IN (SELECT id FROM pharmacies WHERE user_id = auth.uid()));

-- Create RLS policies for order_items
CREATE POLICY "Users can view order items for their orders" ON public.order_items
  FOR SELECT USING (order_id IN (SELECT o.id FROM orders o JOIN pharmacies p ON o.pharmacy_id = p.id WHERE p.user_id = auth.uid()));

CREATE POLICY "Users can create order items for their orders" ON public.order_items
  FOR INSERT WITH CHECK (order_id IN (SELECT o.id FROM orders o JOIN pharmacies p ON o.pharmacy_id = p.id WHERE p.user_id = auth.uid()));

-- Create RLS policies for deliveries
CREATE POLICY "Pharmacy can view deliveries for their orders" ON public.deliveries
  FOR SELECT USING (order_id IN (SELECT o.id FROM orders o JOIN pharmacies p ON o.pharmacy_id = p.id WHERE p.user_id = auth.uid()));

-- Create triggers for updating timestamps
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_pharmacies_updated_at
  BEFORE UPDATE ON public.pharmacies
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_medications_updated_at
  BEFORE UPDATE ON public.medications
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_deliveries_updated_at
  BEFORE UPDATE ON public.deliveries
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create trigger for generating order numbers
CREATE TRIGGER generate_order_number_trigger
  BEFORE INSERT ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.generate_order_number();

-- Create trigger for new user profiles
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Insert sample medications
INSERT INTO public.medications (name, description, category, manufacturer, din_number, unit_price, requires_refrigeration) VALUES
('Acetaminophen 500mg', 'Pain reliever and fever reducer', 'Analgesics', 'Generic Pharma', '12345678', 0.50, false),
('Insulin Regular', 'Fast-acting insulin for diabetes', 'Diabetes', 'DiabeteCare Inc.', '87654321', 25.00, true),
('Amoxicillin 250mg', 'Antibiotic for bacterial infections', 'Antibiotics', 'MedCorp', '11223344', 1.25, false),
('Hydrochlorothiazide 25mg', 'Diuretic for blood pressure', 'Cardiovascular', 'HeartMeds', '44332211', 0.75, false),
('Ventolin Inhaler', 'Bronchodilator for asthma', 'Respiratory', 'BreathEasy', '55667788', 15.50, false)
ON CONFLICT DO NOTHING;