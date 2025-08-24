-- Create table for stray dog reports
CREATE TABLE public.stray_dog_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  reporter_id UUID REFERENCES auth.users(id),
  dog_description TEXT NOT NULL,
  dog_size TEXT NOT NULL,
  dog_color TEXT NOT NULL,
  location TEXT NOT NULL,
  condition TEXT NOT NULL,
  notes TEXT,
  contact_name TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  contact_email TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  photo_urls TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.stray_dog_reports ENABLE ROW LEVEL SECURITY;

-- Create policies for stray dog reports
CREATE POLICY "Anyone can create stray dog reports" 
ON public.stray_dog_reports 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can view their own reports" 
ON public.stray_dog_reports 
FOR SELECT 
USING (auth.uid() = reporter_id OR reporter_id IS NULL);

CREATE POLICY "Users can update their own reports" 
ON public.stray_dog_reports 
FOR UPDATE 
USING (auth.uid() = reporter_id);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_stray_dog_reports_updated_at
BEFORE UPDATE ON public.stray_dog_reports
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();