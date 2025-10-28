-- Insert Profiles (with actual UUIDs from Supabase Auth)
INSERT INTO public.profiles (id, email, full_name, role) VALUES
('28b19278-64ae-45a4-911f-e92c477d42c0', 'vikasbhatiauk@gmail.com', 'Vikas Bhatia', 'vikas'),
('5badb39b-bc19-4529-a903-82236a8f1aae', 'jenniferlbhatia@gmail.com', 'Jennifer Bhatia', 'partner');

-- Insert Business Entities
INSERT INTO public.business_entities (name, entity_type, status, description, created_by) VALUES
('Personal', 'Personal', 'active', 'Personal finances and household', '28b19278-64ae-45a4-911f-e92c477d42c0'),
('JustProtect Inc.', 'inc', 'active', 'Cybersecurity SaaS', '28b19278-64ae-45a4-911f-e92c477d42c0'),
('Vikas Bhatia.Info', 'personal', 'active', 'AI & Cyber Consulting', '28b19278-64ae-45a4-911f-e92c477d42c0'),
('Metafan LLC', 'LLC', 'active', 'Technology venture', '28b19278-64ae-45a4-911f-e92c477d42c0'),
('Honored Coffee', 'Project', 'active', 'AI project', '28b19278-64ae-45a4-911f-e92c477d42c0'),
('Icon Sports Agency', 'Project', 'active', 'Football Agency', '28b19278-64ae-45a4-911f-e92c477d42c0'),
('Fiber Sports Memorabilia / The Sports Memorabilia Store', 'Project', 'active', 'Sports Memorabilia', '28b19278-64ae-45a4-911f-e92c477d42c0'),
('IntakePal', 'Project', 'active', 'AI project', '28b19278-64ae-45a4-911f-e92c477d42c0');
