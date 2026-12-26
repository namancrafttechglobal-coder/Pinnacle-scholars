
-- 1. COURSES
CREATE TABLE IF NOT EXISTS courses (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image TEXT,
    card_icon TEXT,
    card_features JSONB NOT NULL DEFAULT '[]'::jsonb,
    description TEXT NOT NULL,
    overview TEXT,
    subjects JSONB NOT NULL DEFAULT '[]'::jsonb,
    timings JSONB NOT NULL DEFAULT '[]'::jsonb,
    highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
    href TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. FACULTY
CREATE TABLE IF NOT EXISTS faculty (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    qualification TEXT NOT NULL,
    subject TEXT NOT NULL,
    category TEXT NOT NULL,
    experience TEXT,
    description TEXT,
    image TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. STUDENT RESULTS
CREATE TABLE IF NOT EXISTS student_results (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    exam TEXT NOT NULL,
    achievement TEXT NOT NULL,
    image TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. STUDENT TESTIMONIALS
CREATE TABLE IF NOT EXISTS student_testimonials (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    course TEXT NOT NULL,
    category TEXT NOT NULL,
    image TEXT NOT NULL,
    quote TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_courses_category
    ON courses(category);

CREATE INDEX IF NOT EXISTS idx_faculty_category
    ON faculty(category);

CREATE INDEX IF NOT EXISTS idx_results_exam
    ON student_results(exam);

CREATE INDEX IF NOT EXISTS idx_testimonials_category
    ON student_testimonials(category);
