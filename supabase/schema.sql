-- Capsa Database Schema for Supabase (PostgreSQL)

-- Leads table
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role TEXT,
  monthly_volume INTEGER NOT NULL DEFAULT 0,
  estimated_roi NUMERIC,
  design_config JSONB,
  message TEXT,
  source TEXT NOT NULL DEFAULT 'contact' CHECK (source IN ('calculator', 'studio', 'contact', 'direct')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Design configurations table
CREATE TABLE IF NOT EXISTS design_configs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lead_id UUID REFERENCES leads(id) ON DELETE SET NULL,
  primary_color TEXT NOT NULL DEFAULT '#1A1A2E',
  secondary_color TEXT NOT NULL DEFAULT '#C9A84C',
  material TEXT NOT NULL DEFAULT 'kraft' CHECK (material IN ('kraft', 'coton', 'rpet', 'non-tisse')),
  finish TEXT NOT NULL DEFAULT 'mat' CHECK (finish IN ('mat', 'brillant', 'soft-touch')),
  logo_url TEXT,
  preview_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Quote requests table
CREATE TABLE IF NOT EXISTS quote_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'quoted', 'won', 'lost')),
  volume INTEGER NOT NULL,
  design_config_id UUID REFERENCES design_configs(id) ON DELETE SET NULL,
  notes TEXT,
  quoted_price NUMERIC,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quote_requests_status ON quote_requests(status);

-- Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE design_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

-- Service role can do everything (API routes run server-side)
CREATE POLICY "Service role full access on leads"
  ON leads FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access on design_configs"
  ON design_configs FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access on quote_requests"
  ON quote_requests FOR ALL
  USING (auth.role() = 'service_role');

-- Anon can insert leads (for the contact form)
CREATE POLICY "Anon can insert leads"
  ON leads FOR INSERT
  WITH CHECK (true);

-- Anon can insert design configs
CREATE POLICY "Anon can insert design_configs"
  ON design_configs FOR INSERT
  WITH CHECK (true);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER quote_requests_updated_at
  BEFORE UPDATE ON quote_requests
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
