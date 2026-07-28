-- ==============================================================================
-- 🚀 PROJECT MEMOR: COMPLETE SETUP SCRIPT (SCHEMA + SEED)
-- ==============================================================================

-- 1. Clear existing data and tables
DROP TABLE IF EXISTS assessments CASCADE;
DROP TABLE IF EXISTS daily_moods CASCADE;
DROP TABLE IF EXISTS juno_metrics CASCADE;
DROP TABLE IF EXISTS students CASCADE;

-- 2. Create Students Table
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL, -- Encrypted at application layer
    phone_number TEXT, -- Encrypted at application layer
    juno_id TEXT UNIQUE NOT NULL, -- Simulates the link to the LMS
    needs_assessment BOOLEAN DEFAULT false, -- The Trigger State
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create Daily Moods Table
CREATE TABLE daily_moods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    score INTEGER NOT NULL CHECK (score >= 1 AND score <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create Juno Metrics Table
CREATE TABLE juno_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    attendance_percentage INTEGER DEFAULT 100,
    academic_score INTEGER DEFAULT 100,
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Create Assessments Table
CREATE TABLE assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    questionnaire_type TEXT NOT NULL,
    total_score INTEGER NOT NULL,
    severity_tier TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Configure RLS Policies
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_moods ENABLE ROW LEVEL SECURITY;
ALTER TABLE juno_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all public operations on students" ON students FOR ALL USING (true);
CREATE POLICY "Allow all public operations on daily_moods" ON daily_moods FOR ALL USING (true);
CREATE POLICY "Allow all public operations on juno_metrics" ON juno_metrics FOR ALL USING (true);
CREATE POLICY "Allow all public operations on assessments" ON assessments FOR ALL USING (true);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.students TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.daily_moods TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.juno_metrics TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.assessments TO anon;

-- ==============================================================================
-- INSERT DUMMY DATA (Encrypted via Node.js crypto AES-256-GCM)
-- ==============================================================================

-- Insert Students
INSERT INTO students (id, name, phone_number, juno_id, needs_assessment) VALUES
  ('11111111-1111-1111-1111-111111111111', '7bb310e977d1ab2275bbf306703f8bda:196ace81c193e10f22f02145c11f9fa5:71f3e9ddafc62cf45e8c669f62eeabfbdbff', 'a3ff60ba0bf140ffc9dec96e06718348:7136e3a4b483c944c085ce4266fe9332:5815c14d5d7fb4366dae1a9dcf', 'juno-001', false),
  ('22222222-2222-2222-2222-222222222222', 'e056f9bf8a0297844976125549fb22c9:02aff9e8588a9a5ffdab3be3d0687091:659c71044fc2d15a4f033ba8a6d9fe7963b8d1', 'f3887347c7c95e9636750a25279fae38:49e8d602641f5d28134d1922f4f75e20:e8414ff56e0797abf3e0a9d98a', 'juno-002', true),
  ('33333333-3333-3333-3333-333333333333', '46ab6d5bac025ada7ea2dbf9f5bc683a:6ebac69eac002dd80755d1abdb87cae1:c7c87b396ddc952492d5d59afa7193ecdeeb3018f7', 'cc22a9a0454344d3a9beb71aa4d21635:7312b5d66a0ff0a8b3be2238f23e12ac:da6e947d4bbcbb6c4883c985c7', 'juno-003', false),
  ('44444444-4444-4444-4444-444444444444', 'b7bb4c16d0f9166469620290affbdd95:e065188775fa93e0f77c1f1d14a48166:262ae26fc3344f6dcb925c2d', '69fef0996f1341d7ee23fa186ccda6f4:50d5a9106be4b49084a3caa599e4e2fd:27f7ba0c7f6b80107b3d0120d5', 'juno-004', false),
  ('55555555-5555-5555-5555-555555555555', '3c9f178f21cf64187da24c480d3326c4:71b03c54bd0d6a01bee6c20d79a8fdd1:90402f05b3a2e4fc141bb1', 'deeb17d163fdb901d9a6b832ed12c449:c12ea7d702599c06e70d475226cb7596:2c50292154028ce4206cca76fb', 'juno-005', false),
  ('66666666-6666-6666-6666-666666666666', 'a53ae0ff0a3d5c9b4e608ece1c168955:846e5d081adcd5a00f9e11e203a9800d:74567046b6a63d853a928102', 'bbeadbe7ce1457657f38e98f1f4e91ae:659487a7d16ae3e3140b379681d1ea0d:2915160cb8fb53c8e414e16464', 'juno-006', false),
  ('77777777-7777-7777-7777-777777777777', '4cbe5bb1c8fc955fc54bce9991fc0b3f:52ff309a919cb530a811c0e21c93834b:b6a6f91b6668153eccfdd6f8', '896c4e5c69597cc0dbf159415ce31818:622d8cd624d410ab9e965bfb122180fe:b180afa441389b88b58c702145', 'juno-007', false),
  ('88888888-8888-8888-8888-888888888888', '6f7ec77769bec80c192ebcaa1f3c5d4e:2482862eec907f70fe37eaeb4834abb1:c2fe31c3688dbb8ad133', '468d6e0c925138336539f47ace778ff5:74500840e4c4e8b3563dcd1e2d7f6a0a:eefc8a3a74e1b99051872a5288', 'juno-008', false),
  ('99999999-9999-9999-9999-999999999999', 'acf2f9f50800f686f47f2440d543ad76:3e18b5faf3656f90764c3cd3299fc6ea:22a548a6c7cd2b73974adcdedd850d', 'd20f760dc86689e6c40e36868a8a6c53:49504bb501156bbbec6e4bfda42a7141:d7aa1eb9d709fab05a9c2d734e', 'juno-009', false),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '63106befe66d467ceda3ddd5b5183faf:41ba92bb7a34f1913f511cd3e33fdeb7:d3aa99f023796d058bc9b3', 'ca0ecac89d02f314152455f5f81cbec2:cd13fde6e152a21bc4106895e0e21edb:49abb674aad4d4425bc033b7d7', 'juno-010', false),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '4049b2bb5069d806361a732028e3fd52:a437ba5f6929778372fa56bcbc0204b6:a7a59842371b268e20a6', '112b302dcbeab0aa121a12c5968d7dab:2e312a42131c64269292c19ca7737d4b:00c5e91ac4cf42978b434790b3', 'juno-011', false),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'a8c9344cc04f7a5c5ac698b3514a1708:e980d96ef65cafb3b16515b130ca475f:6e9a5dc3d23fc87242d9', '38e22f904603aa7f0a5aa2997215c345:140395c333ad59878b12cfd2b61dbb92:0d7759c685b4749e74317f5ed3', 'juno-012', false),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', '8916b121764ebf006307a90878fcd2ba:aec8faef7bab80778735443374569e5d:efd03f9bac46ca3d060cd4', '47ad072b281089eb365bc432f5292b3a:f735126f74e18f431bdd7cabb80ff1b8:b7c93af129d10f617ef8614091', 'juno-013', false),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'e942ad9ae71dc871df8296de7e8a98ea:4e7a8bf9fab845766146b890a4da3687:83d260984bbb29ff0665ca', '72f298380bcbd83715c0671174d210b3:68700f60562de471715331fd230809ef:d62cf3cde4d5ff0f3dfcd67a3e', 'juno-014', false),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', '782489d9314cbc4f7a1697b37c52aadc:f443e3864259414b279e1ecbbf9e3bbf:cbff24c68a8d69184c92', 'cac7446e0b173be8b219e322f39477e9:0e6c01d3bcb81b257966bb6a9ad73d6d:9c8a6ccd814e439b432d96c312', 'juno-015', false);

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
INSERT INTO assessments (student_id, questionnaire_type, total_score, severity_tier) VALUES
  ('33333333-3333-3333-3333-333333333333', 'TIER_3_SPECIFIC', 24, 'Severe'),
  ('66666666-6666-6666-6666-666666666666', 'TIER_2_GENERAL', 10, 'Moderate'),
  ('99999999-9999-9999-9999-999999999999', 'TIER_3_SPECIFIC', 14, 'Moderate'),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'TIER_3_SPECIFIC', 28, 'Severe');

-- Insert Some Daily Moods
INSERT INTO daily_moods (student_id, score, created_at) VALUES
  ('44444444-4444-4444-4444-444444444444', 4, NOW() - INTERVAL '1 day'),
  ('55555555-5555-5555-5555-555555555555', 3, NOW() - INTERVAL '1 day'),
  ('66666666-6666-6666-6666-666666666666', 2, NOW() - INTERVAL '1 day'),
  ('77777777-7777-7777-7777-777777777777', 5, NOW() - INTERVAL '1 day');
