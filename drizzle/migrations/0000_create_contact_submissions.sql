CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  company text CHECK (company IS NULL OR char_length(company) <= 150),
  website text CHECK (website IS NULL OR char_length(website) <= 500),
  service text NOT NULL CHECK (char_length(service) BETWEEN 1 AND 80),
  budget text NOT NULL CHECK (char_length(budget) BETWEEN 1 AND 40),
  timeline text NOT NULL CHECK (char_length(timeline) BETWEEN 1 AND 60),
  project_details text NOT NULL CHECK (char_length(project_details) BETWEEN 1 AND 3000)
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;