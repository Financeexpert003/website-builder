CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text,
  email text NOT NULL,
  phone text,
  project_type text NOT NULL,
  project_description text NOT NULL,
  expected_project_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contact_submissions_name_length CHECK (char_length(btrim(full_name)) BETWEEN 2 AND 100),
  CONSTRAINT contact_submissions_company_length CHECK (company_name IS NULL OR char_length(company_name) <= 160),
  CONSTRAINT contact_submissions_email_length CHECK (char_length(btrim(email)) BETWEEN 5 AND 254),
  CONSTRAINT contact_submissions_phone_length CHECK (phone IS NULL OR char_length(phone) <= 40),
  CONSTRAINT contact_submissions_project_type_check CHECK (project_type IN ('Corporate Video', 'Exhibition / Event Shoot', 'Cinematic Production', 'Web Series', 'Video Editing', 'Social Media Reels', 'Other')),
  CONSTRAINT contact_submissions_description_length CHECK (char_length(btrim(project_description)) BETWEEN 20 AND 2500)
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role manages contact submissions"
  ON public.contact_submissions
  FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);