import React from 'react';
import { LayoutDashboard, BookOpen, Users, BarChart3, Settings, HelpCircle, Plus, Briefcase, CheckSquare, Target, FileText, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import './AdminSidebar.css';

const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('pathpilot_user');
    navigate('/signin');
  };

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <h2 className="brand-title">Admin Portal</h2>
        <span className="brand-subtitle">Management Suite</span>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/admin" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} end>
          <LayoutDashboard size={20} /><span>Dashboard</span>
        </NavLink>
        <NavLink to="/admin/courses" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <BookOpen size={20} /><span>Courses</span>
        </NavLink>
        <NavLink to="/admin/students" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Users size={20} /><span>Students</span>
        </NavLink>
        <NavLink to="/admin/marks" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <FileText size={20} /><span>Academic Grades</span>
        </NavLink>
        <NavLink to="/admin/companies" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Briefcase size={20} /><span>Companies</span>
        </NavLink>
        <NavLink to="/admin/placements" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <BarChart3 size={20} /><span>Placements</span>
        </NavLink>
        <NavLink to="/admin/skill-tests" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <CheckSquare size={20} /><span>Skill Tests</span>
        </NavLink>
        <NavLink to="/admin/guidance" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <Target size={20} /><span>Guidance</span>
        </NavLink>
        <NavLink to="/admin/stats" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <BarChart3 size={20} /><span>Analytics</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="btn btn-secondary w-full flex items-center justify-center gap-2 mb-4" style={{borderColor:'transparent', background:'var(--color-bg-alt)'}}>
          <LogOut size={16} />
          Sign Out
        </button>
        
        <div className="user-profile-sm">
          <img src="https://ui-avatars.com/api/?name=Admin&background=E1FCEF&color=1DAF61" alt="Admin" className="avatar" />
          <span className="user-name">Admin portrait</span>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
