import React, { useState } from 'react';
import { Leaf, PlusCircle, ClipboardList, Shield, Wrench, BarChart2, CheckCircle2, LogOut, Menu, X, Users } from 'lucide-react';

export default function Navbar({ currentRole, setCurrentRole, activeView, setActiveView, isSupabaseLive, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const roles = [
    {
      id: 'student',
      label: 'Student Portal',
      userName: 'Aarav Sharma (Student)',
      dept: 'Hostel Block-C',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80'
    },
    {
      id: 'staff',
      label: 'Staff Portal',
      userName: 'Rajesh Kumar (Staff)',
      dept: 'Campus Facilities & Sanitation',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    },
    {
      id: 'admin',
      label: 'Admin Hub',
      userName: 'Dr. Meera Sen (Admin)',
      dept: 'Campus Operations Office',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80'
    }
  ];

  const currentRoleInfo = roles.find(r => r.id === currentRole) || roles[0];

  return (
    <header className="navbar">
      <div className="nav-brand" onClick={() => setActiveView('default')}>
        <div className="brand-icon-wrapper">
          <Leaf size={22} strokeWidth={2.5} />
        </div>
        <div className="brand-text-wrap">
          <div className="brand-title">
            Glitch<span>2</span>Green
          </div>
          <span className="brand-tagline">Campus Waste & Facility Management</span>
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="nav-desktop">
        <ul className="nav-links">
          {currentRole === 'student' && (
            <>
              <li>
                <button
                  className={`nav-btn ${activeView === 'report_form' || activeView === 'default' ? 'active' : ''}`}
                  onClick={() => setActiveView('default')}
                >
                  <PlusCircle size={16} /> Report Waste
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeView === 'student_reports' ? 'active' : ''}`}
                  onClick={() => setActiveView('student_reports')}
                >
                  <ClipboardList size={16} /> My Reports
                </button>
              </li>
            </>
          )}

          {currentRole === 'staff' && (
            <>
              <li>
                <button
                  className={`nav-btn ${activeView === 'staff_queue' || activeView === 'default' ? 'active' : ''}`}
                  onClick={() => setActiveView('default')}
                >
                  <Wrench size={16} /> Task Queue
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeView === 'staff_resolved' ? 'active' : ''}`}
                  onClick={() => setActiveView('staff_resolved')}
                >
                  <CheckCircle2 size={16} /> Resolved
                </button>
              </li>
            </>
          )}

          {currentRole === 'admin' && (
            <>
              <li>
                <button
                  className={`nav-btn ${activeView === 'admin_reports' || activeView === 'default' ? 'active' : ''}`}
                  onClick={() => setActiveView('default')}
                >
                  <ClipboardList size={16} /> Reports
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeView === 'admin_staff' ? 'active' : ''}`}
                  onClick={() => setActiveView('admin_staff')}
                >
                  <Wrench size={16} /> Staff
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeView === 'admin_users' ? 'active' : ''}`}
                  onClick={() => setActiveView('admin_users')}
                >
                  <Users size={16} /> Users
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeView === 'admin_analytics' ? 'active' : ''}`}
                  onClick={() => setActiveView('admin_analytics')}
                >
                  <BarChart2 size={16} /> Analytics
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      <div className="nav-right">
        {/* Role Switcher Pill */}
        <div className="persona-switcher">
          <img
            src={currentRoleInfo.avatar}
            alt={currentRoleInfo.userName}
            className="user-avatar"
          />
          <select
            value={currentRole}
            onChange={(e) => {
              setCurrentRole(e.target.value);
              setActiveView('default');
            }}
            className="persona-select"
          >
            <option value="student">Student</option>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Logout */}
        <button className="btn btn-ghost btn-sm nav-logout-btn" onClick={onLogout} title="Sign out">
          <LogOut size={16} />
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-menu" onClick={e => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <img src={currentRoleInfo.avatar} alt="" className="user-avatar" style={{ width: 36, height: 36 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{currentRoleInfo.userName}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)' }}>{currentRoleInfo.dept}</div>
              </div>
            </div>

            <div className="mobile-menu-links">
              {currentRole === 'student' && (
                <>
                  <button onClick={() => { setActiveView('default'); setMobileMenuOpen(false); }}>
                    <PlusCircle size={16} /> Report Campus Waste
                  </button>
                  <button onClick={() => { setActiveView('student_reports'); setMobileMenuOpen(false); }}>
                    <ClipboardList size={16} /> My Reports & Status
                  </button>
                </>
              )}
              {currentRole === 'staff' && (
                <>
                  <button onClick={() => { setActiveView('default'); setMobileMenuOpen(false); }}>
                    <Wrench size={16} /> Task Queue
                  </button>
                  <button onClick={() => { setActiveView('staff_resolved'); setMobileMenuOpen(false); }}>
                    <CheckCircle2 size={16} /> Resolved Archive
                  </button>
                </>
              )}
              {currentRole === 'admin' && (
                <>
                  <button onClick={() => { setActiveView('default'); setMobileMenuOpen(false); }}>
                    <ClipboardList size={16} /> Report Management
                  </button>
                  <button onClick={() => { setActiveView('admin_staff'); setMobileMenuOpen(false); }}>
                    <Wrench size={16} /> Staff Management
                  </button>
                  <button onClick={() => { setActiveView('admin_users'); setMobileMenuOpen(false); }}>
                    <Users size={16} /> User Management
                  </button>
                  <button onClick={() => { setActiveView('admin_analytics'); setMobileMenuOpen(false); }}>
                    <BarChart2 size={16} /> Analytics
                  </button>
                </>
              )}
            </div>

            <div className="mobile-menu-footer">
              <select
                value={currentRole}
                onChange={(e) => { setCurrentRole(e.target.value); setActiveView('default'); setMobileMenuOpen(false); }}
                className="form-select"
                style={{ fontSize: '0.85rem' }}
              >
                <option value="student">Switch to: Student</option>
                <option value="staff">Switch to: Staff</option>
                <option value="admin">Switch to: Admin</option>
              </select>
              <button className="btn btn-secondary btn-sm" onClick={onLogout} style={{ width: '100%', marginTop: '0.75rem' }}>
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
