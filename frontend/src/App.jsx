import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import Navbar from './components/Navbar';
import StudentPortal from './components/StudentPortal';
import StaffPortal from './components/StaffPortal';
import AdminPortal from './components/AdminPortal';
import Footer from './components/Footer';
import { isSupabaseConfigured } from './supabaseClient';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentRole, setCurrentRole] = useState('student'); // 'student', 'staff', 'admin'
  const [activeView, setActiveView] = useState('default');

  const handleLogin = (role) => {
    setCurrentRole(role);
    setIsLoggedIn(true);
    setActiveView('default');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentRole('student');
    setActiveView('default');
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      <Navbar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        activeView={activeView}
        setActiveView={setActiveView}
        isSupabaseLive={isSupabaseConfigured}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {currentRole === 'student' && (
          <StudentPortal
            activeSubView={activeView}
            setActiveSubView={setActiveView}
          />
        )}

        {currentRole === 'staff' && (
          <StaffPortal />
        )}

        {currentRole === 'admin' && (
          <AdminPortal />
        )}
      </main>

      <Footer onNavigate={(role) => setCurrentRole(role)} />
    </div>
  );
}
