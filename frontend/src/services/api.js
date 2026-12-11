const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export const api = {
  // 1. Campus Waste Reports
  getReports: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE}/reports?${query}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for reports');
    }
    return {
      success: true,
      data: [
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
          waste_cleared_kg: 35.0,
          created_at: new Date(Date.now() - 3 * 3600000).toISOString()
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
          water_saved_liters: 850.0,
          created_at: new Date(Date.now() - 24 * 3600000).toISOString()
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
          electricity_saved_kwh: 48.0,
          created_at: new Date(Date.now() - 45 * 60000).toISOString()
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
          waste_cleared_kg: 60.0,
          created_at: new Date(Date.now() - 48 * 3600000).toISOString(),
          resolved_at: new Date(Date.now() - 20 * 3600000).toISOString()
        }
      ]
    };
  },

  createReport: async (reportData) => {
    try {
      const res = await fetch(`${API_BASE}/reports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reportData)
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for createReport');
    }
    return {
      success: true,
      message: 'Report filed successfully!',
      report: { id: `rep-${Date.now()}`, ...reportData, status: 'submitted', created_at: new Date().toISOString() },
      pointsAwarded: 20
    };
  },

  assignReport: async (reportId, staffId) => {
    try {
      const res = await fetch(`${API_BASE}/reports/${reportId}/assign`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ staff_id: staffId })
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for assignReport');
    }
    return { success: true };
  },

  updateReport: async (reportId, updateData) => {
    try {
      const res = await fetch(`${API_BASE}/reports/${reportId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for updateReport');
    }
    return { success: true, data: updateData };
  },

  deleteReport: async (reportId) => {
    try {
      const res = await fetch(`${API_BASE}/reports/${reportId}`, {
        method: 'DELETE'
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for deleteReport');
    }
    return { success: true };
  },

  // 2. Admin Management APIs
  getAllUsers: async (role = '') => {
    try {
      const res = await fetch(`${API_BASE}/admin/users?role=${role}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for getAllUsers');
    }
    return {
      success: true,
      data: [
        { id: '10000000-0000-0000-0000-000000000001', name: 'Aarav Sharma', email: 'aarav.student@campus.edu', role: 'student', department_or_hostel: 'Hostel Block-C (B.Tech CS)', green_points: 140, status: 'active' },
        { id: '10000000-0000-0000-0000-000000000002', name: 'Ananya Verma', email: 'ananya.student@campus.edu', role: 'student', department_or_hostel: 'Hostel Block-A (Design Dept)', green_points: 220, status: 'active' },
        { id: '20000000-0000-0000-0000-000000000001', name: 'Rajesh Kumar', email: 'rajesh.staff@campus.edu', role: 'staff', department_or_hostel: 'Campus Sanitation & Waste Crew', green_points: 450, status: 'active' },
        { id: '20000000-0000-0000-0000-000000000002', name: 'Suresh Patel', email: 'suresh.staff@campus.edu', role: 'staff', department_or_hostel: 'Plumbing & Water Maintenance', green_points: 380, status: 'active' },
        { id: '30000000-0000-0000-0000-000000000001', name: 'Dr. Meera Sen (Admin)', email: 'admin.meera@campus.edu', role: 'admin', department_or_hostel: 'Campus Sustainability Office', green_points: 950, status: 'active' }
      ]
    };
  },

  updateUser: async (userId, data) => {
    try {
      const res = await fetch(`${API_BASE}/admin/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for updateUser');
    }
    return { success: true };
  },

  getStaffManagement: async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/staff`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for getStaffManagement');
    }
    return {
      success: true,
      data: [
        { id: '20000000-0000-0000-0000-000000000001', name: 'Rajesh Kumar', role: 'staff', department_or_hostel: 'Campus Sanitation & Waste Crew', phone: '+91 98111 22233', total_assigned: 4, active_tasks: 1, completed_tasks: 3, efficiency_rate: 75 },
        { id: '20000000-0000-0000-0000-000000000002', name: 'Suresh Patel', role: 'staff', department_or_hostel: 'Plumbing & Water Maintenance', phone: '+91 98111 22234', total_assigned: 3, active_tasks: 1, completed_tasks: 2, efficiency_rate: 67 },
        { id: '20000000-0000-0000-0000-000000000003', name: 'Kavita Devi', role: 'staff', department_or_hostel: 'Electrical & Energy Oversight', phone: '+91 98111 22235', total_assigned: 2, active_tasks: 0, completed_tasks: 2, efficiency_rate: 100 }
      ]
    };
  },

  getCampusAnalytics: async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/analytics`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('API fallback for getCampusAnalytics');
    }
    return {
      success: true,
      summary: {
        total_reports: 28,
        resolved_reports: 22,
        in_progress_reports: 4,
        pending_reports: 2,
        resolution_rate_percent: 79,
        total_waste_cleared_kg: 420.5,
        total_water_saved_liters: 3200,
        total_electricity_saved_kwh: 580,
        total_students: 120,
        total_staff: 8
      },
      categoryBreakdown: {
        food_waste: 11,
        water_leak: 7,
        electricity_lights: 5,
        plastic_litter: 4,
        overflowing_bins: 1
      },
      buildingBreakdown: {
        'Central Canteen': 9,
        'Hostel Block-A': 6,
        'Academic Block B': 5,
        'Hostel Block-C': 4,
        'Sports Complex': 4
      }
    };
  }
};
