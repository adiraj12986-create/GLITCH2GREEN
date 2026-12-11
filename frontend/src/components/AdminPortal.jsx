import React, { useState, useEffect } from 'react';
import { Shield, Users, Wrench, ClipboardList, BarChart2, Trash2, CheckCircle2, UserCheck, AlertTriangle, ArrowUpRight, Droplets, Zap, Utensils, RefreshCw } from 'lucide-react';
import { api } from '../services/api';

export default function AdminPortal() {
  const [activeTab, setActiveTab] = useState('reports'); // 'reports', 'users', 'staff', 'analytics'
  const [reports, setReports] = useState([]);
  const [users, setUsers] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  // Filters for reports
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Selected report for staff assignment
  const [assignModalReport, setAssignModalReport] = useState(null);
  const [selectedStaffId, setSelectedStaffId] = useState('');

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const loadAllAdminData = async () => {
    const r = await api.getReports();
    const u = await api.getAllUsers();
    const s = await api.getStaffManagement();
    const a = await api.getCampusAnalytics();

    setReports(r.data || []);
    setUsers(u.data || []);
    setStaffList(s.data || []);
    setAnalytics(a);
    if (s.data && s.data.length > 0) {
      setSelectedStaffId(s.data[0].id);
    }
  };

  // Admin Action: Delete Report
  const handleDeleteReport = async (reportId) => {
    if (!window.confirm('Are you sure you want to delete this campus report?')) return;
    await api.deleteReport(reportId);
    setReports(prev => prev.filter(r => r.id !== reportId));
  };

  // Admin Action: Assign Staff
  const handleAssignStaff = async () => {
    if (!assignModalReport || !selectedStaffId) return;
    await api.assignReport(assignModalReport.id, selectedStaffId);
    const assignedStaff = staffList.find(s => s.id === selectedStaffId);
    setReports(prev => prev.map(r => r.id === assignModalReport.id ? {
      ...r,
      assigned_staff_id: selectedStaffId,
      assigned_staff_name: assignedStaff?.name || 'Staff',
      status: 'assigned'
    } : r));
    setAssignModalReport(null);
  };

  // Admin Action: Override Status
  const handleStatusOverride = async (reportId, newStatus) => {
    await api.updateReport(reportId, { status: newStatus });
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: newStatus } : r));
  };

  // Admin Action: Update User Role
  const handleRoleChange = async (userId, newRole) => {
    await api.updateUser(userId, { role: newRole });
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    const s = await api.getStaffManagement();
    setStaffList(s.data || []);
  };

  // Admin Action: Toggle User Status
  const handleStatusToggle = async (userId, currentStatus) => {
    const nextStatus = currentStatus === 'active' ? 'suspended' : 'active';
    await api.updateUser(userId, { status: nextStatus });
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: nextStatus } : u));
  };

  const filteredReports = reports.filter(r => {
    if (statusFilter && r.status !== statusFilter) return false;
    if (categoryFilter && r.category !== categoryFilter) return false;
    return true;
  });

  const summary = analytics?.summary || {
    total_reports: reports.length,
    resolved_reports: reports.filter(r => r.status === 'resolved').length,
    resolution_rate_percent: 79,
    total_waste_cleared_kg: 420.5,
    total_water_saved_liters: 3200,
    total_electricity_saved_kwh: 580
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Admin Top Banner */}
      <div className="eco-card" style={{ background: '#ffffff', padding: '1.5rem 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-emerald">ADMIN GOVERNANCE CONSOLE</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>
                DR. MEERA SEN (OPERATIONS HEAD)
              </span>
            </div>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--emerald-900)' }}>
              Campus Waste Governance & Master Operations
            </h2>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={loadAllAdminData}>
            <RefreshCw size={14} /> Refresh Data
          </button>
        </div>
      </div>

      {/* 4 Top KPI Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="eco-card" style={{ borderLeft: '4px solid var(--emerald-600)' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>TOTAL REPORTS FILED</span>
          <div className="metric-number" style={{ fontSize: '2rem', color: 'var(--emerald-900)', margin: '0.3rem 0' }}>
            {summary.total_reports}
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--emerald-700)', fontWeight: 600 }}>
            {summary.resolved_reports} Resolved ({summary.resolution_rate_percent}%)
          </span>
        </div>

        <div className="eco-card" style={{ borderLeft: '4px solid #10b981' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>WASTE CLEARED & DIVERTED</span>
          <div className="metric-number" style={{ fontSize: '2rem', color: 'var(--emerald-900)', margin: '0.3rem 0' }}>
            {summary.total_waste_cleared_kg} <span style={{ fontSize: '1rem', color: 'var(--emerald-600)' }}>kg</span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>Food compost + recycling</span>
        </div>

        <div className="eco-card" style={{ borderLeft: '4px solid #059669' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>WATER LOSS PREVENTED</span>
          <div className="metric-number" style={{ fontSize: '2rem', color: 'var(--emerald-900)', margin: '0.3rem 0' }}>
            {summary.total_water_saved_liters} <span style={{ fontSize: '1rem', color: 'var(--emerald-600)' }}>L</span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>Leaking taps/valves fixed</span>
        </div>

        <div className="eco-card" style={{ borderLeft: '4px solid #047857' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--slate-500)', fontWeight: 600 }}>ELECTRICITY SAVED</span>
          <div className="metric-number" style={{ fontSize: '2rem', color: 'var(--emerald-900)', margin: '0.3rem 0' }}>
            {summary.total_electricity_saved_kwh} <span style={{ fontSize: '1rem', color: 'var(--emerald-600)' }}>kWh</span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>Empty hall shutoffs</span>
        </div>
      </div>

      {/* Admin Navigation Sub-Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '2px solid var(--slate-200)', paddingBottom: '0.75rem', flexWrap: 'wrap' }}>
        <button
          className={`btn btn-sm ${activeTab === 'reports' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('reports')}
        >
          <ClipboardList size={16} /> Report Management ({reports.length})
        </button>
        <button
          className={`btn btn-sm ${activeTab === 'staff' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('staff')}
        >
          <Wrench size={16} /> Staff Management ({staffList.length})
        </button>
        <button
          className={`btn btn-sm ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('users')}
        >
          <Users size={16} /> User Management ({users.length})
        </button>
        <button
          className={`btn btn-sm ${activeTab === 'analytics' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart2 size={16} /> Campus Hotspot Analytics
        </button>
      </div>

      {/* TAB 1: REPORT MANAGEMENT */}
      {activeTab === 'reports' && (
        <div className="eco-card">
          <div className="eco-card-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--emerald-900)' }}>
                Campus Reports Master Ledger
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                Dispatch staff, override status, and resolve issues across all campus buildings
              </p>
            </div>

            {/* Filter controls */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="form-select"
                style={{ padding: '0.45rem 0.8rem', fontSize: '0.85rem' }}
              >
                <option value="">All Statuses</option>
                <option value="submitted">Submitted</option>
                <option value="assigned">Assigned</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="form-select"
                style={{ padding: '0.45rem 0.8rem', fontSize: '0.85rem' }}
              >
                <option value="">All Categories</option>
                <option value="food_waste">Food Waste</option>
                <option value="water_leak">Water Leak</option>
                <option value="electricity_lights">Electricity</option>
                <option value="plastic_litter">Plastic Litter</option>
              </select>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--slate-200)', color: 'var(--slate-500)', fontSize: '0.78rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>Report Details</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Location</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Category</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Student</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Assigned Staff</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Admin Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((rep) => (
                  <tr key={rep.id} style={{ borderBottom: '1px solid var(--slate-100)' }}>
                    <td style={{ padding: '1rem', maxWidth: '240px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--slate-900)' }}>{rep.title}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--slate-400)', fontFamily: 'var(--font-mono)' }}>ID: {rep.id}</div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ fontWeight: 600, color: 'var(--slate-800)' }}>{rep.location_building}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>{rep.location_room_details}</div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className="badge badge-emerald">
                        {rep.category.replace('_', ' ')}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--slate-700)' }}>
                      {rep.student_name}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {rep.assigned_staff_name ? (
                        <div style={{ fontWeight: 600, color: 'var(--emerald-800)' }}>{rep.assigned_staff_name}</div>
                      ) : (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setAssignModalReport(rep)}
                        >
                          Assign Staff
                        </button>
                      )}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <select
                        value={rep.status}
                        onChange={(e) => handleStatusOverride(rep.id, e.target.value)}
                        className="form-select"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem', width: 'auto' }}
                      >
                        <option value="submitted">Submitted</option>
                        <option value="assigned">Assigned</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          className="btn btn-ghost btn-sm"
                          style={{ color: '#ef4444' }}
                          title="Delete Report"
                          onClick={() => handleDeleteReport(rep.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: STAFF MANAGEMENT */}
      {activeTab === 'staff' && (
        <div className="eco-card">
          <div className="eco-card-header">
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--emerald-900)' }}>
                Campus Maintenance & Facilities Staff Management
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                Monitor staff task load, department allocation, and resolution efficiency
              </p>
            </div>
            <span className="badge badge-emerald">{staffList.length} Active Staff</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {staffList.map((st) => (
              <div key={st.id} className="eco-card" style={{ background: '#ffffff', border: '1px solid var(--slate-200)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <img
                    src={st.avatar_url || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'}
                    alt={st.name}
                    style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--slate-900)' }}>{st.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--slate-500)' }}>{st.department_or_hostel}</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem', background: 'var(--slate-50)', padding: '0.75rem', borderRadius: '8px' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>ACTIVE TASKS</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f97316' }}>{st.active_tasks}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>COMPLETED</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--emerald-700)' }}>{st.completed_tasks}</div>
                  </div>
                </div>

                <div style={{ fontSize: '0.82rem', color: 'var(--slate-600)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Contact: {st.phone}</span>
                  <span style={{ fontWeight: 600, color: 'var(--emerald-800)' }}>{st.efficiency_rate}% Rate</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: USER MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="eco-card">
          <div className="eco-card-header">
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--emerald-900)' }}>
                Campus Users Directory (Students, Staff, Admin)
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                Manage roles, view green points, and toggle account activation
              </p>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--slate-200)', color: 'var(--slate-500)', fontSize: '0.78rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>User</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Department / Hostel</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Current Role</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Green Points</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Admin Control</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} style={{ borderBottom: '1px solid var(--slate-100)' }}>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ fontWeight: 600, color: 'var(--slate-900)' }}>{u.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>{u.email}</div>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--slate-700)' }}>
                      {u.department_or_hostel || 'General Campus'}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className="form-select"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.82rem', width: 'auto' }}
                      >
                        <option value="student">Student</option>
                        <option value="staff">Staff</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td style={{ padding: '1rem', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--emerald-800)' }}>
                      {u.green_points || 0} pts
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge ${u.status === 'active' ? 'badge-low' : 'badge-critical'}`}>
                        {u.status?.toUpperCase() || 'ACTIVE'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleStatusToggle(u.id, u.status || 'active')}
                      >
                        {u.status === 'active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: CAMPUS ANALYTICS & HOTSPOTS */}
      {activeTab === 'analytics' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Building Hotspots */}
          <div className="eco-card">
            <h3 style={{ fontSize: '1.25rem', color: 'var(--emerald-900)', marginBottom: '0.5rem' }}>
              Campus Wastage Hotspots
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)', marginBottom: '1.25rem' }}>
              Locations generating the highest frequency of student waste reports
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {Object.entries(analytics?.buildingBreakdown || {
                'Central Canteen': 9,
                'Hostel Block-A': 6,
                'Academic Block B': 5,
                'Hostel Block-C': 4,
                'Sports Complex': 4
              }).map(([bld, cnt]) => (
                <div key={bld} style={{ padding: '0.75rem 1rem', background: 'var(--slate-50)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, color: 'var(--slate-800)' }}>{bld}</span>
                  <span className="badge badge-emerald">{cnt} Reports</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="eco-card">
            <h3 style={{ fontSize: '1.25rem', color: 'var(--emerald-900)', marginBottom: '0.5rem' }}>
              Wastage Category Distribution
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)', marginBottom: '1.25rem' }}>
              Breakdown by environmental impact type
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {Object.entries(analytics?.categoryBreakdown || {
                food_waste: 11,
                water_leak: 7,
                electricity_lights: 5,
                plastic_litter: 4,
                overflowing_bins: 1
              }).map(([cat, cnt]) => (
                <div key={cat} style={{ padding: '0.75rem 1rem', background: 'var(--slate-50)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, color: 'var(--slate-800)', textTransform: 'capitalize' }}>
                    {cat.replace('_', ' ')}
                  </span>
                  <span className="badge badge-low">{cnt} Incidents</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Dispatch / Assign Staff */}
      {assignModalReport && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="eco-card" style={{ background: '#ffffff', maxWidth: '480px', width: '100%' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--emerald-900)', marginBottom: '0.4rem' }}>
              Dispatch Staff Member
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)', marginBottom: '1.25rem' }}>
              Assign report: <strong>{assignModalReport.title}</strong> ({assignModalReport.location_building})
            </p>

            <div className="form-group">
              <label className="form-label">Select Sanitation / Maintenance Staff</label>
              <select
                value={selectedStaffId}
                onChange={(e) => setSelectedStaffId(e.target.value)}
                className="form-select"
              >
                {staffList.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} — {st.department_or_hostel} ({st.active_tasks} Active Tasks)
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setAssignModalReport(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleAssignStaff}
              >
                Confirm Assignment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
