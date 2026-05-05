import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import { Search, Filter, MoreHorizontal, Download } from 'lucide-react';
import './AdminStudents.css';

const AdminStudents = () => {
  const containerRef = useRef();
  const [searchTerm, setSearchTerm] = useState('');
  const [studentsList, setStudentsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch from Backend
    fetch('http://localhost:5001/students')
      .then(res => res.json())
      .then(data => {
        console.log('Raw data from backend API:', data);
        if (!Array.isArray(data)) {
          console.error('Expected an array of students, got:', data);
          return;
        }
        const mappedData = data.map(s => ({
          id: s.student_id,
          name: s.name,
          email: s.email,
          gender: s.gender,
          major: s.department,
          status: s.batch_year <= 2020 ? 'Graduated' : (s.cgpa < 6 ? 'At Risk' : 'Active'),
          progress: Math.min(Math.round((s.cgpa / 10) * 100), 100),
          batch_year: s.batch_year
        }));
        setStudentsList(mappedData);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch:', err);
        setIsLoading(false);
      });

    gsap.fromTo('.stagger-item', 
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' }
    );
  }, []);

  const filteredStudents = studentsList.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.major.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-layout" ref={containerRef}>
      <AdminSidebar />
      <main className="admin-content">
        <div className="dashboard-header stagger-item">
          <div>
            <h1 className="page-title">Student Directory</h1>
            <p className="page-subtitle">Manage and track student progress across all enrolled programs.</p>
          </div>
          <div className="flex gap-4">
            <button className="btn btn-secondary flex items-center gap-2">
              <Download size={16} />
              Export CSV
            </button>
            <a href="/admin/students/add" className="btn btn-primary flex items-center gap-2" style={{textDecoration: 'none'}}>
              <span style={{fontSize: '18px', lineHeight: 1}}>+</span>
              Add Student
            </a>
          </div>
        </div>

        <div className="students-container stagger-item">
          <div className="table-controls mb-6 flex justify-between items-center">
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search students..." 
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="btn btn-secondary flex items-center gap-2">
              <Filter size={16} />
              Filter
            </button>
          </div>

          <table className="data-table w-full">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>PROGRAM / MAJOR</th>
                <th>BATCH YEAR</th>
                <th>STATUS</th>
                <th>PROGRESS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="stagger-item">
                  <td>
                    <div className="student-info">
                      <img src={`https://ui-avatars.com/api/?name=${student.name.replace(' ', '+')}&background=${student.gender === 'F' ? 'FDE2E4' : 'E2E8F0'}&color=1E293B`} className="student-avatar" alt={student.name} />
                      <div>
                        <div className="font-semibold text-primary">{student.name}</div>
                        <div className="text-xs text-muted mt-1">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="text-muted text-sm">{student.major}</span></td>
                  <td><span className="text-muted font-medium text-sm">{student.batch_year}</span></td>
                  <td>
                    <span className={`status-pill ${student.status.toLowerCase().replace(' ', '-')}`}>
                      {student.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="table-progress-bg">
                        <div className="table-progress-fill" style={{width: `${student.progress}%`}}></div>
                      </div>
                      <span className="text-xs font-semibold text-muted w-8">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="text-right">
                    <MoreHorizontal size={20} className="text-muted cursor-pointer hover:text-primary transition-colors" />
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-muted">
                    No students found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminStudents;
