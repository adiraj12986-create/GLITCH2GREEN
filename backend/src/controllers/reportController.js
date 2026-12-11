const mockStore = require('../services/mockDataStore');

const reportController = {
  // 1. Student submits a new campus waste/issue report
  createReport: async (req, res, next) => {
    try {
      const {
        title,
        category,
        location_building,
        location_room_details,
        description,
        image_url,
        urgency = 'medium'
      } = req.body;

      if (!title || !category || !location_building || !description) {
        return res.status(400).json({ error: 'Please provide title, category, building, and description.' });
      }

      const studentId = req.user?.id || '10000000-0000-0000-0000-000000000001';
      const student = mockStore.users.find(u => u.id === studentId) || mockStore.users[0];

      const newReport = {
        id: `rep-${Date.now()}`,
        student_id: student.id,
        student_name: student.name,
        title,
        category,
        location_building,
        location_room_details: location_room_details || 'General Area',
        description,
        image_url: image_url || 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80',
        urgency,
        status: 'submitted',
        assigned_staff_id: null,
        assigned_staff_name: null,
        resolution_notes: null,
        resolution_image_url: null,
        waste_cleared_kg: 0,
        water_saved_liters: 0,
        electricity_saved_kwh: 0,
        created_at: new Date().toISOString(),
        resolved_at: null
      };

      mockStore.campusReports.unshift(newReport);

      // Reward student with 20 green points for reporting!
      student.green_points = (student.green_points || 0) + 20;

      res.status(201).json({
        success: true,
        message: 'Campus waste issue reported successfully! Staff notified.',
        report: newReport,
        pointsAwarded: 20
      });
    } catch (err) {
      next(err);
    }
  },

  // 2. Get campus reports (filtered by role or queries)
  getReports: async (req, res, next) => {
    try {
      const { status, category, building, myReports } = req.query;
      let reports = [...mockStore.campusReports];

      const currentUser = req.user;

      // If student requests only their reports
      if (myReports === 'true' && currentUser) {
        reports = reports.filter(r => r.student_id === currentUser.id);
      }

      // Filter by status if requested
      if (status) {
        reports = reports.filter(r => r.status === status);
      }

      // Filter by category
      if (category) {
        reports = reports.filter(r => r.category === category);
      }

      // Filter by building
      if (building) {
        reports = reports.filter(r => r.location_building.toLowerCase().includes(building.toLowerCase()));
      }

      res.json({
        success: true,
        count: reports.length,
        data: reports
      });
    } catch (err) {
      next(err);
    }
  },

  // 3. Assign report to staff (Staff self-assignment or Admin dispatch)
  assignReport: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { staff_id } = req.body;
      const report = mockStore.campusReports.find(r => r.id === id);

      if (!report) {
        return res.status(404).json({ error: 'Report not found.' });
      }

      const assignedStaff = mockStore.users.find(u => u.id === staff_id) || req.user;

      report.assigned_staff_id = assignedStaff.id;
      report.assigned_staff_name = assignedStaff.name;
      report.status = 'assigned';

      res.json({
        success: true,
        message: `Task assigned to ${assignedStaff.name}`,
        data: report
      });
    } catch (err) {
      next(err);
    }
  },

  // 4. Update status & resolution details (Staff or Admin)
  updateReport: async (req, res, next) => {
    try {
      const { id } = req.params;
      const {
        status,
        resolution_notes,
        resolution_image_url,
        waste_cleared_kg,
        water_saved_liters,
        electricity_saved_kwh
      } = req.body;

      const report = mockStore.campusReports.find(r => r.id === id);
      if (!report) {
        return res.status(404).json({ error: 'Report not found.' });
      }

      if (status) report.status = status;
      if (resolution_notes !== undefined) report.resolution_notes = resolution_notes;
      if (resolution_image_url !== undefined) report.resolution_image_url = resolution_image_url;
      if (waste_cleared_kg !== undefined) report.waste_cleared_kg = Number(waste_cleared_kg);
      if (water_saved_liters !== undefined) report.water_saved_liters = Number(water_saved_liters);
      if (electricity_saved_kwh !== undefined) report.electricity_saved_kwh = Number(electricity_saved_kwh);

      if (status === 'resolved') {
        report.resolved_at = new Date().toISOString();

        // Award green points to staff member
        if (report.assigned_staff_id) {
          const staff = mockStore.users.find(u => u.id === report.assigned_staff_id);
          if (staff) staff.green_points = (staff.green_points || 0) + 50;
        }
      }

      res.json({
        success: true,
        message: `Report status updated to ${report.status}`,
        data: report
      });
    } catch (err) {
      next(err);
    }
  },

  // 5. Delete report (Admin only)
  deleteReport: async (req, res, next) => {
    try {
      const { id } = req.params;
      const index = mockStore.campusReports.findIndex(r => r.id === id);

      if (index === -1) {
        return res.status(404).json({ error: 'Report not found.' });
      }

      mockStore.campusReports.splice(index, 1);
      res.json({ success: true, message: 'Report deleted by administrator.' });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = reportController;
