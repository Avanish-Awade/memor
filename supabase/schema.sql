-- 🚀 PROJECT MEMOR: SUPABASE SCHEMA

-- 1. Students Table
-- The core table. Notice the 'needs_assessment' flag. This is the magic state 
-- that will tell your frontend to pop up the clinical questionnaire modal.
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL, -- Encrypted at application layer
    phone_number TEXT, -- Encrypted at application layer
    juno_id TEXT UNIQUE NOT NULL, -- Simulates the link to the LMS
    needs_assessment BOOLEAN DEFAULT false, -- The Trigger State
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Daily Moods Table (Smoke Detector - Part 1)
-- Captures the 1-5 emoji check-ins.
CREATE TABLE daily_moods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    score INTEGER NOT NULL CHECK (score >= 1 AND score <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Juno Metrics Table (Smoke Detector - Part 2)
-- The mock LMS data. The admin button will inject bad data here to trigger the system.
CREATE TABLE juno_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    attendance_percentage INTEGER DEFAULT 100, -- e.g., 60 for 60%
    academic_score INTEGER DEFAULT 100, -- e.g., 60 for 60%
    logged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Assessments Table (The Clinical Result)
-- Stores the final Tier 2 (DASS-21) or Tier 3 (PHQ-9) score after the trigger fires.
CREATE TABLE assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    questionnaire_type TEXT NOT NULL, -- e.g., 'TIER_2_GENERAL' or 'TIER_3_SPECIFIC'
    total_score INTEGER NOT NULL,
    severity_tier TEXT NOT NULL, -- 'Low', 'Moderate', 'Severe'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==============================================================================
-- HACKATHON SURVIVAL CODE: Disable Row Level Security (RLS) blocks.
-- By default, Supabase blocks all frontend read/writes. This opens it up 
-- so your Antigravity Next.js app can talk to it freely during the hackathon.
-- ==============================================================================

ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_moods ENABLE ROW LEVEL SECURITY;
ALTER TABLE juno_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all public operations on students" ON students FOR ALL USING (true);
CREATE POLICY "Allow all public operations on daily_moods" ON daily_moods FOR ALL USING (true);
CREATE POLICY "Allow all public operations on juno_metrics" ON juno_metrics FOR ALL USING (true);
CREATE POLICY "Allow all public operations on assessments" ON assessments FOR ALL USING (true);

-- Explicitly grant permissions to the anon role so the frontend can access the tables
GRANT SELECT, INSERT, UPDATE, DELETE ON public.students TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.daily_moods TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.juno_metrics TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.assessments TO anon;
