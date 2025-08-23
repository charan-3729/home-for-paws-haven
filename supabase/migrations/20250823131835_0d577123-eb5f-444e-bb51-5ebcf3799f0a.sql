-- Create adoption applications table
CREATE TABLE public.adoption_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  dog_id INTEGER NOT NULL,
  dog_name TEXT NOT NULL,
  applicant_name TEXT NOT NULL,
  applicant_email TEXT NOT NULL,
  applicant_phone TEXT NOT NULL,
  address TEXT NOT NULL,
  housing_type TEXT NOT NULL,
  has_yard BOOLEAN NOT NULL DEFAULT false,
  has_pets BOOLEAN NOT NULL DEFAULT false,
  pet_experience TEXT,
  reason_for_adoption TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.adoption_applications ENABLE ROW LEVEL SECURITY;

-- Create policies for adoption applications
CREATE POLICY "Users can view their own applications" 
ON public.adoption_applications 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own applications" 
ON public.adoption_applications 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications" 
ON public.adoption_applications 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_adoption_applications_updated_at
BEFORE UPDATE ON public.adoption_applications
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();