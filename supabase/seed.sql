-- Clear existing data
TRUNCATE TABLE assessments, daily_moods, juno_metrics, students CASCADE;

-- Insert Students (WeSchool Mumbai Programs)
INSERT INTO students (id, name, major, juno_id, needs_assessment) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Student A (Stable)', 'PGDM', 'juno-001', false),
  ('22222222-2222-2222-2222-222222222222', 'Student B (Burnout)', 'PGDM E-Biz', 'juno-002', true),
  ('33333333-3333-3333-3333-333333333333', 'Student C (High Risk)', 'MMS', 'juno-003', false),
  ('44444444-4444-4444-4444-444444444444', 'Priya Sharma', 'PGDM Business Design', 'juno-004', false),
  ('55555555-5555-5555-5555-555555555555', 'Rahul Desai', 'PGDM Healthcare', 'juno-005', false),
  ('66666666-6666-6666-6666-666666666666', 'Anjali Mehta', 'PGDM Retail', 'juno-006', false),
  ('77777777-7777-7777-7777-777777777777', 'Vikram Singh', 'PGDM Rural Management', 'juno-007', false),
  ('88888888-8888-8888-8888-888888888888', 'Neha Gupta', 'PGDM', 'juno-008', false),
  ('99999999-9999-9999-9999-999999999999', 'Siddharth Patel', 'MMS', 'juno-009', false),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Rohit Verma', 'PGDM E-Biz', 'juno-010', false),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Kavya Iyer', 'PGDM Business Design', 'juno-011', false),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Aryan Khan', 'PGDM Healthcare', 'juno-012', false),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Meera Reddy', 'PGDM Retail', 'juno-013', false),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Karan Joshi', 'PGDM Rural Management', 'juno-014', false),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'Sneha Nair', 'MMS', 'juno-015', false);

-- Insert Juno Metrics
INSERT INTO juno_metrics (student_id, attendance_percentage, academic_score) VALUES
  ('11111111-1111-1111-1111-111111111111', 95, 88), -- Stable
  ('22222222-2222-2222-2222-222222222222', 55, 62), -- Burnout (needs_assessment=true)
  ('33333333-3333-3333-3333-333333333333', 45, 48), -- High Risk
  ('44444444-4444-4444-4444-444444444444', 92, 91),
  ('55555555-5555-5555-5555-555555555555', 88, 76),
  ('66666666-6666-6666-6666-666666666666', 75, 68),
  ('77777777-7777-7777-7777-777777777777', 98, 94),
  ('88888888-8888-8888-8888-888888888888', 82, 80),
  ('99999999-9999-9999-9999-999999999999', 60, 55),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 91, 89),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 87, 85),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 65, 70),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 94, 92),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 78, 75),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 85, 82);

-- Insert Some Existing Assessments to populate the Admin Chart
-- 111 (Stable) -> No severe assessments (Safe)
-- 333 (High Risk) -> Severe assessment
-- 666 (Retail) -> Moderate assessment
-- 999 (MMS) -> Moderate assessment
-- ccc (Healthcare) -> Severe assessment
INSERT INTO assessments (student_id, questionnaire_type, total_score, severity_tier) VALUES
  ('33333333-3333-3333-3333-333333333333', 'TIER_3_SPECIFIC', 24, 'Severe'),
  ('66666666-6666-6666-6666-666666666666', 'TIER_2_GENERAL', 10, 'Moderate'),
  ('99999999-9999-9999-9999-999999999999', 'TIER_3_SPECIFIC', 14, 'Moderate'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'TIER_3_SPECIFIC', 28, 'Severe');

-- Insert Some Daily Moods (just for realism, mostly skipped so the popup will trigger for the active mock user)
INSERT INTO daily_moods (student_id, score, created_at) VALUES
  ('44444444-4444-4444-4444-444444444444', 4, NOW() - INTERVAL '1 day'),
  ('55555555-5555-5555-5555-555555555555', 3, NOW() - INTERVAL '1 day'),
  ('66666666-6666-6666-6666-666666666666', 2, NOW() - INTERVAL '1 day'),
  ('77777777-7777-7777-7777-777777777777', 5, NOW() - INTERVAL '1 day');
