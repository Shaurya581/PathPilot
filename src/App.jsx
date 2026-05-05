import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import PlacementStats from './pages/PlacementStats';
import StudentProfile from './pages/StudentProfile';
import StudentDashboard from './pages/StudentDashboard';
import SignIn from './pages/SignIn';
import AdminStudents from './pages/AdminStudents';
import AddStudent from './pages/AddStudent';
import AdminCourses from './pages/AdminCourses';
import AdminCompanies from './pages/AdminCompanies';
import AdminPlacements from './pages/AdminPlacements';
import AdminMarks from './pages/AdminMarks';
import AdminSkillTests from './pages/AdminSkillTests';
import AdminGuidance from './pages/AdminGuidance';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/stats" element={<PlacementStats />} />
        <Route path="/admin/students" element={<AdminStudents />} />
        <Route path="/admin/students/add" element={<AddStudent />} />
        <Route path="/admin/courses" element={<AdminCourses />} />
        <Route path="/admin/companies" element={<AdminCompanies />} />
        <Route path="/admin/placements" element={<AdminPlacements />} />
        <Route path="/admin/marks" element={<AdminMarks />} />
        <Route path="/admin/skill-tests" element={<AdminSkillTests />} />
        <Route path="/admin/guidance" element={<AdminGuidance />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
