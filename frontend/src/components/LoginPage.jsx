import React, { useState } from 'react';
import { Leaf, GraduationCap, Wrench, Shield, ArrowRight, Sparkles } from 'lucide-react';

export default function LoginPage({ onLogin }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const roles = [
    {
      id: 'student',
      label: 'Student',
      desc: 'Report campus waste, track issues, earn green points',
      icon: GraduationCap,
      color: '#10b981',
      demoEmail: 'aarav.student@campus.edu',
      demoName: 'Aarav Sharma',
    },
    {
      id: 'staff',
      label: 'Staff',
      desc: 'Resolve reported issues, manage task queue',
      icon: Wrench,
      color: '#059669',
      demoEmail: 'rajesh.staff@campus.edu',
      demoName: 'Rajesh Kumar',
    },
    {
      id: 'admin',
      label: 'Admin',
      desc: 'Full access: users, reports, staff, analytics',
      icon: Shield,
      color: '#047857',
      demoEmail: 'admin.meera@campus.edu',
      demoName: 'Dr. Meera Sen',
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    if (!selectedRole) {
      setError('Please select a role to continue');
      return;
    }
    setIsLoading(true);
    setError('');

    // Simulate login
    setTimeout(() => {
      onLogin(selectedRole);
      setIsLoading(false);
    }, 800);
  };

  const handleDemoLogin = (role) => {
    setIsLoading(true);
    setError('');
    setTimeout(() => {
      onLogin(role.id);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="login-page">
      {/* Animated background elements */}
      <div className="login-bg-shapes">
        <div className="bg-shape bg-shape-1"></div>
        <div className="bg-shape bg-shape-2"></div>
        <div className="bg-shape bg-shape-3"></div>
      </div>

      <div className="login-container">
        {/* Left: Branding & Info */}
        <div className="login-hero">
          <div className="login-brand">
            <div className="login-brand-icon">
              <Leaf size={32} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="login-title">
                Glitch<span>2</span>Green
              </h1>
              <p className="login-tagline">Campus Waste & Facility Management</p>
            </div>
          </div>

          <h2 className="login-headline">
            Spot Campus Waste.<br />
            <span>Fix the Future.</span>
          </h2>

          <p className="login-subtitle">
            Empowering students, maintenance staff, and administrators to detect and
            eliminate waste across hostels, cafeterias, and academic blocks.
          </p>

          <div className="login-stats">
            <div className="login-stat">
              <div className="login-stat-number">420+</div>
              <div className="login-stat-label">kg Waste Cleared</div>
            </div>
            <div className="login-stat">
              <div className="login-stat-number">3,200</div>
              <div className="login-stat-label">Liters Water Saved</div>
            </div>
            <div className="login-stat">
              <div className="login-stat-number">580</div>
              <div className="login-stat-label">kWh Energy Saved</div>
            </div>
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="login-form-panel">
          <div className="login-form-header">
            <h3>Welcome Back</h3>
            <p>Select your role and sign in to continue</p>
          </div>

          {/* Role Selection Cards */}
          <div className="role-cards">
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  className={`role-card ${isSelected ? 'role-card-active' : ''}`}
                  onClick={() => {
                    setSelectedRole(role.id);
                    setError('');
                  }}
                  type="button"
                >
                  <div className="role-card-icon" style={{ background: `${role.color}15`, color: role.color }}>
                    <Icon size={20} />
                  </div>
                  <div className="role-card-info">
                    <div className="role-card-label">{role.label}</div>
                    <div className="role-card-desc">{role.desc}</div>
                  </div>
                  {isSelected && (
                    <div className="role-card-check">
                      <Sparkles size={14} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {error && (
            <div className="login-error">{error}</div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder={selectedRole ? roles.find(r => r.id === selectedRole)?.demoEmail : 'Select a role first...'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg login-submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="login-spinner"></span>
                  Signing in...
                </>
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access */}
          <div className="demo-access">
            <div className="demo-divider">
              <span>or try a quick demo</span>
            </div>
            <div className="demo-buttons">
              {roles.map((role) => (
                <button
                  key={role.id}
                  className="btn btn-ghost btn-sm demo-btn"
                  onClick={() => handleDemoLogin(role)}
                  disabled={isLoading}
                  type="button"
                >
                  Demo as {role.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
