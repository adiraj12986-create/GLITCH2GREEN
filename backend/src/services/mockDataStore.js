// In-memory data store for Campus Waste & Facility Management
// 3 Roles: student, staff, admin
const mockStore = {
  users: [
    // Students
    {
      id: '10000000-0000-0000-0000-000000000001',
      email: 'aarav.student@campus.edu',
      name: 'Aarav Sharma',
      role: 'student',
      department_or_hostel: 'Hostel Block-C (B.Tech CS)',
      phone: '+91 98765 43210',
      green_points: 140,
      avatar_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      created_at: new Date('2026-02-01').toISOString()
    },
    {
      id: '10000000-0000-0000-0000-000000000002',
      email: 'ananya.student@campus.edu',
      name: 'Ananya Verma',
      role: 'student',
      department_or_hostel: 'Hostel Block-A (Design Dept)',
      phone: '+91 98765 43211',
      green_points: 220,
      avatar_url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      created_at: new Date('2026-02-10').toISOString()
    },

    // Staff (Maintenance & Facilities)
    {
      id: '20000000-0000-0000-0000-000000000001',
      email: 'rajesh.staff@campus.edu',
      name: 'Rajesh Kumar',
      role: 'staff',
      department_or_hostel: 'Campus Sanitation & Waste Crew',
      phone: '+91 98111 22233',
      green_points: 450,
      avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      created_at: new Date('2026-01-15').toISOString()
    },
    {
      id: '20000000-0000-0000-0000-000000000002',
      email: 'suresh.staff@campus.edu',
      name: 'Suresh Patel',
      role: 'staff',
      department_or_hostel: 'Plumbing & Water Maintenance',
      phone: '+91 98111 22234',
      green_points: 380,
      avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      created_at: new Date('2026-01-20').toISOString()
    },
    {
      id: '20000000-0000-0000-0000-000000000003',
      email: 'kavita.staff@campus.edu',
      name: 'Kavita Devi',
      role: 'staff',
      department_or_hostel: 'Electrical & Energy Oversight',
      phone: '+91 98111 22235',
      green_points: 310,
      avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      created_at: new Date('2026-02-05').toISOString()
    },

    // Admin
    {
      id: '30000000-0000-0000-0000-000000000001',
      email: 'admin.meera@campus.edu',
      name: 'Dr. Meera Sen (Admin)',
      role: 'admin',
      department_or_hostel: 'Campus Sustainability & Operations Office',
      phone: '+91 98999 88877',
      green_points: 950,
      avatar_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
      status: 'active',
      created_at: new Date('2026-01-01').toISOString()
    }
  ],

  campusReports: [
    {
      id: 'rep-101',
      student_id: '10000000-0000-0000-0000-000000000001',
      student_name: 'Aarav Sharma',
      title: 'Overflowing Food Waste Bins Near Central Mess',
      category: 'food_waste',
      location_building: 'Central Canteen',
      location_room_details: 'Ground floor exit near tray return',
      description: 'Bins are overflowing with unsegregated food waste and attracting pests. Needs immediate composting bin transfer.',
      image_url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500&auto=format&fit=crop&q=80',
      urgency: 'high',
      status: 'assigned',
      assigned_staff_id: '20000000-0000-0000-0000-000000000001',
      assigned_staff_name: 'Rajesh Kumar',
      resolution_notes: null,
      resolution_image_url: null,
      waste_cleared_kg: 35.0,
      water_saved_liters: 0,
      electricity_saved_kwh: 0,
      created_at: new Date(Date.now() - 3 * 3600000).toISOString(),
      resolved_at: null
    },
    {
      id: 'rep-102',
      student_id: '10000000-0000-0000-0000-000000000002',
      student_name: 'Ananya Verma',
      title: 'Continuous Faucet Leak in 2nd Floor Restroom',
      category: 'water_leak',
      location_building: 'Hostel Block-A',
      location_room_details: '2nd Floor North Wing Washroom (Tap #3)',
      description: 'Water tap valve is broken and running continuously for over 2 days, wasting clean water onto the floor.',
      image_url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=80',
      urgency: 'high',
      status: 'in_progress',
      assigned_staff_id: '20000000-0000-0000-0000-000000000002',
      assigned_staff_name: 'Suresh Patel',
      resolution_notes: 'Washer replaced. Pressure test ongoing.',
      resolution_image_url: null,
      waste_cleared_kg: 0,
      water_saved_liters: 850.0,
      electricity_saved_kwh: 0,
      created_at: new Date(Date.now() - 24 * 3600000).toISOString(),
      resolved_at: null
    },
    {
      id: 'rep-103',
      student_id: '10000000-0000-0000-0000-000000000001',
      student_name: 'Aarav Sharma',
      title: 'All ACs and Projector Running in Empty Auditorium',
      category: 'electricity_lights',
      location_building: 'Academic Block B',
      location_room_details: 'Auditorium Hall 2',
      description: 'Class finished at 1 PM but 4 large central AC units and stage lights were left ON in an empty locked room.',
      image_url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=500&auto=format&fit=crop&q=80',
      urgency: 'medium',
      status: 'submitted',
      assigned_staff_id: null,
      assigned_staff_name: null,
      resolution_notes: null,
      resolution_image_url: null,
      waste_cleared_kg: 0,
      water_saved_liters: 0,
      electricity_saved_kwh: 48.0,
      created_at: new Date(Date.now() - 45 * 60000).toISOString(),
      resolved_at: null
    },
    {
      id: 'rep-104',
      student_id: '10000000-0000-0000-0000-000000000002',
      student_name: 'Ananya Verma',
      title: 'Plastic Packaging & Carton Dump Behind Sports Complex',
      category: 'plastic_litter',
      location_building: 'Sports Complex',
      location_room_details: 'Behind Tennis Court Bleachers',
      description: 'Event organizers dumped empty plastic bottles and packaging cartons instead of recycling.',
      image_url: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=500&auto=format&fit=crop&q=80',
      urgency: 'medium',
      status: 'resolved',
      assigned_staff_id: '20000000-0000-0000-0000-000000000001',
      assigned_staff_name: 'Rajesh Kumar',
      resolution_notes: 'Cleaned and segregated 60kg of recyclable plastic into the campus recycling unit.',
      resolution_image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80',
      waste_cleared_kg: 60.0,
      water_saved_liters: 0,
      electricity_saved_kwh: 0,
      created_at: new Date(Date.now() - 48 * 3600000).toISOString(),
      resolved_at: new Date(Date.now() - 20 * 3600000).toISOString()
    }
  ]
};

module.exports = mockStore;
