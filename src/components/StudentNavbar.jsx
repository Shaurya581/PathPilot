import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import './StudentNavbar.css';

const StudentNavbar = () => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('pathpilot_user');
    navigate('/signin');
  };

  return (
    <nav className="student-navbar">
      <div className="navbar-brand">
        <span className="brand-logo">PathPilot</span>
      </div>
      
      <div className="navbar-links">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} end>Explore</NavLink>
        <NavLink to="/student/dashboard" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Recommendations</NavLink>
        <NavLink to="/admin/stats" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Stats</NavLink>
        <NavLink to="/student/profile" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Profile</NavLink>
      </div>

      <div className="navbar-actions">
        <div className="action-icon" onClick={handleLogout} style={{cursor: 'pointer'}} title="Sign Out">
          <LogOut size={20} />
        </div>
      </div>
    </nav>
  );
};

export default StudentNavbar;
