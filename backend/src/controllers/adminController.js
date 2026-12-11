const mockStore = require('../services/mockDataStore');

const adminController = {
  // 1. User Management: Get all users (students, staff, admin)
  getAllUsers: async (req, res, next) => {
    try {
      const { role } = req.query;
      let users = [...mockStore.users];
      if (role) {
        users = users.filter(u => u.role === role);
      }
      res.json({ success: true, count: users.length, data: users });
    } catch (err) {
      next(err);
    }
  },

  // 2. User Management: Update user role or status (Admin control)
  updateUser: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { role, status, department_or_hostel } = req.body;
      const user = mockStore.users.find(u => u.id === id);

      if (!user) {
        return res.status(404).json({ error: 'User not found.' });
      }

      if (role) user.role = role;
      if (status) user.status = status;
      if (department_or_hostel) user.department_or_hostel = department_or_hostel;

      res.json({ success: true, message: 'User updated successfully', data: user });
    } catch (err) {
      next(err);
    }
  },

  // 3. Staff Management: Get staff list with assigned tasks and metrics
  getStaffManagement: async (req, res, next) => {
    try {
      const staffList = mockStore.users
        .filter(u => u.role === 'staff')
        .map(staff => {
          const assignedReports = mockStore.campusReports.filter(r => r.assigned_staff_id === staff.id);
          const resolvedReports = assignedReports.filter(r => r.status === 'resolved');
          const activeReports = assignedReports.filter(r => r.status === 'assigned' || r.status === 'in_progress');

          return {
            ...staff,
            total_assigned: assignedReports.length,
            active_tasks: activeReports.length,
            completed_tasks: resolvedReports.length,
            efficiency_rate: assignedReports.length > 0 ? Math.round((resolvedReports.length / assignedReports.length) * 100) : 100
          };
        });

      res.json({ success: true, count: staffList.length, data: staffList });
    } catch (err) {
      next(err);
    }
  },

  // 4. Campus Waste Analytics & ESG Metrics
  getCampusAnalytics: async (req, res, next) => {
    try {
      const reports = mockStore.campusReports;
      const totalReports = reports.length;
      const resolved = reports.filter(r => r.status === 'resolved').length;
      const inProgress = reports.filter(r => r.status === 'in_progress').length;
      const pending = reports.filter(r => r.status === 'submitted' || r.status === 'assigned').length;

      let totalWasteClearedKg = 0;
      let totalWaterSavedLiters = 0;
      let totalElectricitySavedKwh = 0;

      const categoryBreakdown = {};
      const buildingBreakdown = {};

      reports.forEach(r => {
        totalWasteClearedKg += Number(r.waste_cleared_kg || 0);
        totalWaterSavedLiters += Number(r.water_saved_liters || 0);
        totalElectricitySavedKwh += Number(r.electricity_saved_kwh || 0);

        categoryBreakdown[r.category] = (categoryBreakdown[r.category] || 0) + 1;
        buildingBreakdown[r.location_building] = (buildingBreakdown[r.location_building] || 0) + 1;
      });

      res.json({
        success: true,
        summary: {
          total_reports: totalReports,
          resolved_reports: resolved,
          in_progress_reports: inProgress,
          pending_reports: pending,
          resolution_rate_percent: totalReports > 0 ? Math.round((resolved / totalReports) * 100) : 0,
          total_waste_cleared_kg: totalWasteClearedKg,
          total_water_saved_liters: totalWaterSavedLiters,
          total_electricity_saved_kwh: totalElectricitySavedKwh,
          total_students: mockStore.users.filter(u => u.role === 'student').length,
          total_staff: mockStore.users.filter(u => u.role === 'staff').length,
        },
        categoryBreakdown,
        buildingBreakdown
      });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = adminController;
