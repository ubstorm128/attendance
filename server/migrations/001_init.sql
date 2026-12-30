CREATE TABLE IF NOT EXISTS attendance_admins (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS teachers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS subjects (
    id TEXT PRIMARY KEY,
    teacher_id TEXT NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    code TEXT DEFAULT 'GEN',
    department TEXT DEFAULT 'GENERAL',
    section TEXT DEFAULT '',
    semester TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS semester TEXT DEFAULT '';
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS is_elective BOOLEAN DEFAULT false;

CREATE TABLE IF NOT EXISTS students (
    enrollment TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    section TEXT DEFAULT '',
    avatar TEXT DEFAULT '',
    about TEXT DEFAULT ''
);
ALTER TABLE students ADD COLUMN IF NOT EXISTS avatar TEXT DEFAULT '';
ALTER TABLE students ADD COLUMN IF NOT EXISTS about TEXT DEFAULT '';
ALTER TABLE students ADD COLUMN IF NOT EXISTS semester TEXT DEFAULT '';
ALTER TABLE students ADD COLUMN IF NOT EXISTS email TEXT UNIQUE;
ALTER TABLE students ADD COLUMN IF NOT EXISTS password TEXT;
ALTER TABLE students ADD COLUMN IF NOT EXISTS is_coordinator BOOLEAN DEFAULT false;
ALTER TABLE teachers ADD COLUMN IF NOT EXISTS email TEXT UNIQUE;
ALTER TABLE attendance_admins ADD COLUMN IF NOT EXISTS email TEXT UNIQUE;

CREATE TABLE IF NOT EXISTS student_subjects (
    enrollment TEXT REFERENCES students(enrollment) ON DELETE CASCADE ON UPDATE CASCADE,
    subject_id TEXT REFERENCES subjects(id) ON DELETE CASCADE,
    PRIMARY KEY (enrollment, subject_id)
);

CREATE TABLE IF NOT EXISTS sessions (
    id SERIAL PRIMARY KEY,
    teacher_id TEXT NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
    teacher_name TEXT NOT NULL,
    subject TEXT DEFAULT '',
    subject_id TEXT REFERENCES subjects(id) ON DELETE SET NULL,
    qr_token TEXT NOT NULL,
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE sessions ADD COLUMN IF NOT EXISTS subject_id TEXT REFERENCES subjects(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS attendance (
    id SERIAL PRIMARY KEY,
    session_id INTEGER NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    enrollment TEXT NOT NULL,
    name TEXT NOT NULL,
    section TEXT DEFAULT '',
    time TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (session_id, enrollment)
);
