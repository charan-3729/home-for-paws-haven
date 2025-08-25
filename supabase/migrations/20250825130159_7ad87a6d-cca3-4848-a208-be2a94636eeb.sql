-- Fix security vulnerability: Remove public access to anonymous stray dog reports
-- The current policy allows anyone to view anonymous reports which contain sensitive personal data

-- Drop the existing vulnerable policy
DROP POLICY IF EXISTS "Users can view their own reports" ON public.stray_dog_reports;

-- Create a secure policy that only allows users to view their own authenticated reports
CREATE POLICY "Users can view their own authenticated reports" 
ON public.stray_dog_reports 
FOR SELECT 
USING (auth.uid() = reporter_id AND reporter_id IS NOT NULL);

-- Create a separate policy for staff/admin access to all reports (if needed in future)
-- This is commented out for now, but can be enabled when admin roles are implemented
-- CREATE POLICY "Staff can view all reports" 
-- ON public.stray_dog_reports 
-- FOR SELECT 
-- USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));