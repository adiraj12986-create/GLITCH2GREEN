-- ==============================================================================
-- GLITCH2GREEN — Campus Waste & Facility Management Schema
-- Exactly 3 Roles: student, staff, admin
-- Focus: Reporting campus wastage (food, plastic, water leak, electricity, bins)
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table (3 Roles: student, staff, admin)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'staff', 'admin')),
    department_or_hostel VARCHAR(150),
    phone VARCHAR(30),
    avatar_url TEXT,
    green_points INT DEFAULT 0,
    status VARCHAR(30) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Campus Waste & Issue Reports Table
CREATE TABLE IF NOT EXISTS campus_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (
        category IN ('food_waste', 'overflowing_bins', 'water_leak', 'electricity_lights', 'plastic_litter', 'e_waste_lab', 'garden_grounds')
    ),
    location_building VARCHAR(100) NOT NULL, -- e.g. Hostel A, Central Canteen, Academic Block B, Library
    location_room_details VARCHAR(255),      -- e.g. 2nd Floor Restroom, Room 304, Near Gate 2
    description TEXT NOT NULL,
    image_url TEXT,
    urgency VARCHAR(20) DEFAULT 'medium' CHECK (urgency IN ('low', 'medium', 'high', 'emergency')),
    status VARCHAR(30) DEFAULT 'submitted' CHECK (status IN ('submitted', 'assigned', 'in_progress', 'resolved', 'closed')),
    assigned_staff_id UUID REFERENCES users(id) ON DELETE SET NULL,
    resolution_notes TEXT,
    resolution_image_url TEXT,
    waste_cleared_kg NUMERIC(8, 2) DEFAULT 0.00,
    water_saved_liters NUMERIC(8, 2) DEFAULT 0.00,
    electricity_saved_kwh NUMERIC(8, 2) DEFAULT 0.00,
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Staff Task Assignments
CREATE TABLE IF NOT EXISTS staff_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    report_id UUID NOT NULL REFERENCES campus_reports(id) ON DELETE CASCADE,
    staff_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES users(id) ON DELETE SET NULL,
    status VARCHAR(30) DEFAULT 'assigned' CHECK (status IN ('assigned', 'in_progress', 'completed')),
    notes TEXT,
    assigned_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Admin Audit Logs
CREATE TABLE IF NOT EXISTS admin_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    target_type VARCHAR(50) NOT NULL,
    target_id UUID,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for Fast Querying
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_reports_student ON campus_reports(student_id);
CREATE INDEX IF NOT EXISTS idx_reports_staff ON campus_reports(assigned_staff_id);
CREATE INDEX IF NOT EXISTS idx_reports_status ON campus_reports(status);
CREATE INDEX IF NOT EXISTS idx_reports_category ON campus_reports(category);
CREATE INDEX IF NOT EXISTS idx_reports_building ON campus_reports(location_building);

-- Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE campus_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_assignments ENABLE ROW LEVEL SECURITY;

CREATE POLICY users_view ON users FOR SELECT USING (TRUE);
CREATE POLICY reports_view ON campus_reports FOR SELECT USING (TRUE);
CREATE POLICY reports_insert ON campus_reports FOR INSERT WITH CHECK (TRUE);
CREATE POLICY reports_update ON campus_reports FOR UPDATE USING (TRUE);
