-- ==============================================================================
-- GLITCH2GREEN — Campus Waste Management Seed Data
-- 3 Roles: student, staff, admin
-- ==============================================================================

-- 1. Insert Campus Users
INSERT INTO users (id, email, name, role, department_or_hostel, phone, green_points, avatar_url)
VALUES
    -- Students
    ('10000000-0000-0000-0000-000000000001', 'aarav.student@campus.edu', 'Aarav Sharma', 'student', 'Hostel Block-C (B.Tech CS)', '+91 98765 43210', 140, 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'),
    ('10000000-0000-0000-0000-000000000002', 'ananya.student@campus.edu', 'Ananya Verma', 'student', 'Hostel Block-A (Design Dept)', '+91 98765 43211', 220, 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'),
    ('10000000-0000-0000-0000-000000000003', 'rohit.student@campus.edu', 'Rohit Patel', 'student', 'Day Scholar (Mechanical Engg)', '+91 98765 43212', 80, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'),

    -- Staff (Facilities, Maintenance, Sanitation)
    ('20000000-0000-0000-0000-000000000001', 'rajesh.staff@campus.edu', 'Rajesh Kumar', 'staff', 'Campus Sanitation & Waste Crew', '+91 98111 22233', 450, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'),
    ('20000000-0000-0000-0000-000000000002', 'suresh.staff@campus.edu', 'Suresh Patel', 'staff', 'Plumbing & Water Maintenance', '+91 98111 22234', 380, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'),
    ('20000000-0000-0000-0000-000000000003', 'kavita.staff@campus.edu', 'Kavita Devi', 'staff', 'Electrical & Energy Oversight', '+91 98111 22235', 310, 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'),

    -- Admin
    ('30000000-0000-0000-0000-000000000001', 'admin.meera@campus.edu', 'Dr. Meera Sen (Admin)', 'admin', 'Campus Sustainability & Operations Office', '+91 98999 88877', 950, 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80')
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Sample Campus Waste Reports
INSERT INTO campus_reports (id, student_id, title, category, location_building, location_room_details, description, urgency, status, assigned_staff_id, waste_cleared_kg, water_saved_liters, electricity_saved_kwh, created_at)
VALUES
    ('90000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Overflowing Food Waste Bins Near Central Mess', 'food_waste', 'Central Canteen', 'Ground floor exit near tray return', 'Bins are overflowing with unsegregated food waste and attracting pests. Needs immediate composting bin transfer.', 'high', 'assigned', '20000000-0000-0000-0000-000000000001', 35.0, 0, 0, NOW() - INTERVAL '3 hours'),
    ('90000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Continuous Faucet Leak in 2nd Floor Restroom', 'water_leak', 'Hostel Block-A', '2nd Floor North Wing Washroom (Tap #3)', 'Water tap valve is broken and running continuously for over 2 days, wasting clean water onto the floor.', 'high', 'in_progress', '20000000-0000-0000-0000-000000000002', 0, 850.0, 0, NOW() - INTERVAL '1 day'),
    ('90000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 'All ACs and Projector Running in Empty Auditorium', 'electricity_lights', 'Academic Block B', 'Auditorium Hall 2', 'Class finished at 1 PM but 4 large central AC units and stage lights were left ON in an empty locked room.', 'medium', 'submitted', NULL, 0, 0, 48.0, NOW() - INTERVAL '45 minutes'),
    ('90000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000002', 'Plastic Packaging & Carton Dump Behind Sports Complex', 'plastic_litter', 'Sports Complex', 'Behind Tennis Court Bleachers', 'Event organizers dumped empty plastic bottles and packaging cartons instead of recycling.', 'medium', 'resolved', '20000000-0000-0000-0000-000000000001', 60.0, 0, 0, NOW() - INTERVAL '2 days')
ON CONFLICT (id) DO NOTHING;
