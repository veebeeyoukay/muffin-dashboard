-- Muffin Dashboard - Complete Database Schema
-- Run this entire file in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- TABLES
-- ============================================================================

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('vikas', 'partner')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Business Entities
CREATE TABLE IF NOT EXISTS public.business_entities (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'inactive')) DEFAULT 'active',
  description TEXT,
  created_by UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Financial Snapshots
CREATE TABLE IF NOT EXISTS public.financial_snapshots (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  business_entity_id UUID REFERENCES public.business_entities(id) ON DELETE CASCADE,
  month DATE NOT NULL,
  cash_balance DECIMAL(12, 2) NOT NULL DEFAULT 0,
  money_in DECIMAL(12, 2) NOT NULL DEFAULT 0,
  money_out DECIMAL(12, 2) NOT NULL DEFAULT 0,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Income Pipeline
CREATE TABLE IF NOT EXISTS public.income_pipeline (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  business_entity_id UUID REFERENCES public.business_entities(id) ON DELETE SET NULL,
  client_name TEXT NOT NULL,
  description TEXT,
  stage TEXT NOT NULL CHECK (stage IN ('prospect', 'proposal', 'contracted', 'paid')) DEFAULT 'prospect',
  estimated_value DECIMAL(12, 2) NOT NULL,
  probability INTEGER NOT NULL DEFAULT 50 CHECK (probability >= 0 AND probability <= 100),
  expected_close_date DATE,
  actual_close_date DATE,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  business_entity_id UUID REFERENCES public.business_entities(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL CHECK (status IN ('in_progress', 'blocked', 'ready_to_ship', 'revenue_generating', 'completed')) DEFAULT 'in_progress',
  priority INTEGER DEFAULT 3 CHECK (priority >= 1 AND priority <= 5),
  estimated_revenue DECIMAL(12, 2),
  revenue_timeframe TEXT,
  time_invested_hours INTEGER DEFAULT 0,
  blockers TEXT,
  partner_notes TEXT,
  partner_priority INTEGER CHECK (partner_priority >= 1 AND partner_priority <= 5),
  created_by UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activity Log
CREATE TABLE IF NOT EXISTS public.activity_log (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  activity_type TEXT NOT NULL,
  description TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Conversations (Phase 2)
CREATE TABLE IF NOT EXISTS public.conversations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  related_to_type TEXT NOT NULL CHECK (related_to_type IN ('project', 'income', 'general')),
  related_to_id UUID,
  question TEXT NOT NULL,
  response TEXT,
  asked_by UUID REFERENCES auth.users(id) NOT NULL,
  responded_by UUID REFERENCES auth.users(id),
  resolved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- INDEXES
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_business_entities_status ON public.business_entities(status);
CREATE INDEX IF NOT EXISTS idx_financial_snapshots_month ON public.financial_snapshots(month);
CREATE INDEX IF NOT EXISTS idx_financial_snapshots_entity ON public.financial_snapshots(business_entity_id);
CREATE INDEX IF NOT EXISTS idx_income_pipeline_stage ON public.income_pipeline(stage);
CREATE INDEX IF NOT EXISTS idx_income_pipeline_entity ON public.income_pipeline(business_entity_id);
CREATE INDEX IF NOT EXISTS idx_projects_status ON public.projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_entity ON public.projects(business_entity_id);
CREATE INDEX IF NOT EXISTS idx_activity_log_created ON public.activity_log(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_log_user ON public.activity_log(user_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.income_pipeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read all profiles, only own profile can be updated
CREATE POLICY "Allow read access to all profiles" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Business Entities: All users can read, only Vikas can create/update
CREATE POLICY "Allow read access to all business entities" ON public.business_entities
  FOR SELECT USING (true);

CREATE POLICY "Vikas can insert business entities" ON public.business_entities
  FOR INSERT WITH CHECK (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

CREATE POLICY "Vikas can update business entities" ON public.business_entities
  FOR UPDATE USING (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

-- Financial Snapshots: All can read, only Vikas can create/update
CREATE POLICY "Allow read access to all financial snapshots" ON public.financial_snapshots
  FOR SELECT USING (true);

CREATE POLICY "Vikas can insert financial snapshots" ON public.financial_snapshots
  FOR INSERT WITH CHECK (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

CREATE POLICY "Vikas can update financial snapshots" ON public.financial_snapshots
  FOR UPDATE USING (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

-- Income Pipeline: All can read, only Vikas can create/update
CREATE POLICY "Allow read access to all income pipeline" ON public.income_pipeline
  FOR SELECT USING (true);

CREATE POLICY "Vikas can insert income pipeline" ON public.income_pipeline
  FOR INSERT WITH CHECK (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

CREATE POLICY "Vikas can update income pipeline" ON public.income_pipeline
  FOR UPDATE USING (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

-- Projects: All can read, Vikas can create/full update, Partner can update notes
CREATE POLICY "Allow read access to all projects" ON public.projects
  FOR SELECT USING (true);

CREATE POLICY "Vikas can insert projects" ON public.projects
  FOR INSERT WITH CHECK (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

CREATE POLICY "Vikas can update all project fields" ON public.projects
  FOR UPDATE USING (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'vikas')
  );

CREATE POLICY "Partner can update project notes" ON public.projects
  FOR UPDATE USING (
    auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'partner')
  );

-- Activity Log: All can read, all authenticated users can insert
CREATE POLICY "Allow read access to all activity log" ON public.activity_log
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert activity log" ON public.activity_log
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Conversations: All can read, all can insert, only creator can update
CREATE POLICY "Allow read access to all conversations" ON public.conversations
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert conversations" ON public.conversations
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update own conversations" ON public.conversations
  FOR UPDATE USING (auth.uid() = asked_by OR auth.uid() = responded_by);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to relevant tables
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_business_entities_updated_at ON public.business_entities;
CREATE TRIGGER update_business_entities_updated_at
  BEFORE UPDATE ON public.business_entities
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_financial_snapshots_updated_at ON public.financial_snapshots;
CREATE TRIGGER update_financial_snapshots_updated_at
  BEFORE UPDATE ON public.financial_snapshots
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_income_pipeline_updated_at ON public.income_pipeline;
CREATE TRIGGER update_income_pipeline_updated_at
  BEFORE UPDATE ON public.income_pipeline
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_projects_updated_at ON public.projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_conversations_updated_at ON public.conversations;
CREATE TRIGGER update_conversations_updated_at
  BEFORE UPDATE ON public.conversations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- ACTIVITY LOGGING TRIGGERS
-- ============================================================================

-- Function to log project changes
CREATE OR REPLACE FUNCTION log_project_activity()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.activity_log (activity_type, description, user_id)
    VALUES ('project_created', 'Created project: ' || NEW.title, NEW.created_by);
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.status != NEW.status THEN
      INSERT INTO public.activity_log (activity_type, description, user_id)
      VALUES ('project_status_changed', 'Project "' || NEW.title || '" status changed from ' || OLD.status || ' to ' || NEW.status, NEW.created_by);
    END IF;
    IF OLD.partner_notes IS DISTINCT FROM NEW.partner_notes AND NEW.partner_notes IS NOT NULL THEN
      INSERT INTO public.activity_log (activity_type, description, user_id)
      VALUES ('project_comment_added', 'Comment added to project: ' || NEW.title, auth.uid());
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_log_project_activity ON public.projects;
CREATE TRIGGER trigger_log_project_activity
  AFTER INSERT OR UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION log_project_activity();

-- Function to log financial changes
CREATE OR REPLACE FUNCTION log_financial_activity()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.activity_log (activity_type, description, user_id)
    VALUES ('financial_snapshot_created', 'Created financial snapshot for ' || TO_CHAR(NEW.month, 'Month YYYY'), NEW.created_by);
  ELSIF TG_OP = 'UPDATE' THEN
    INSERT INTO public.activity_log (activity_type, description, user_id)
    VALUES ('financial_snapshot_updated', 'Updated financial snapshot for ' || TO_CHAR(NEW.month, 'Month YYYY'), auth.uid());
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_log_financial_activity ON public.financial_snapshots;
CREATE TRIGGER trigger_log_financial_activity
  AFTER INSERT OR UPDATE ON public.financial_snapshots
  FOR EACH ROW
  EXECUTE FUNCTION log_financial_activity();

-- Function to log pipeline changes
CREATE OR REPLACE FUNCTION log_pipeline_activity()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.activity_log (activity_type, description, user_id)
    VALUES ('pipeline_item_created', 'Added pipeline item: ' || NEW.client_name, NEW.created_by);
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD.stage != NEW.stage THEN
      INSERT INTO public.activity_log (activity_type, description, user_id)
      VALUES ('pipeline_stage_changed', 'Pipeline item "' || NEW.client_name || '" moved from ' || OLD.stage || ' to ' || NEW.stage, auth.uid());
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_log_pipeline_activity ON public.income_pipeline;
CREATE TRIGGER trigger_log_pipeline_activity
  AFTER INSERT OR UPDATE ON public.income_pipeline
  FOR EACH ROW
  EXECUTE FUNCTION log_pipeline_activity();

-- ============================================================================
-- INITIAL DATA (Run after creating user accounts in Supabase Auth)
-- ============================================================================

-- NOTE: Replace 'VIKAS-UUID-HERE' and 'JENNIFER-UUID-HERE' with actual UUIDs
-- from Supabase Auth after creating the user accounts

-- Uncomment and run these after creating users:

/*
-- Insert Profiles (Replace UUIDs)
INSERT INTO public.profiles (id, email, full_name, role) VALUES
('VIKAS-UUID-HERE', 'vikasbhatiauk@gmail.com', 'Vikas Bhatia', 'vikas'),
('JENNIFER-UUID-HERE', 'jenniferlbhatia@gmail.com', 'Jennifer Bhatia', 'partner');

-- Insert Business Entities (Replace VIKAS-UUID-HERE)
INSERT INTO public.business_entities (name, entity_type, status, description, created_by) VALUES
('Personal', 'Personal', 'active', 'Personal finances and household', 'VIKAS-UUID-HERE'),
('JustProtect Inc.', 'LLC', 'active', 'Cybersecurity consulting and risk management', 'VIKAS-UUID-HERE'),
('Metafan LLC', 'LLC', 'active', 'Technology venture', 'VIKAS-UUID-HERE'),
('Honored Coffee', 'Project', 'active', 'AI project', 'VIKAS-UUID-HERE'),
('IntakePal', 'Project', 'active', 'AI project', 'VIKAS-UUID-HERE');
*/

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Run these to verify setup:
-- SELECT * FROM public.profiles;
-- SELECT * FROM public.business_entities;
-- SELECT * FROM public.activity_log ORDER BY created_at DESC;
