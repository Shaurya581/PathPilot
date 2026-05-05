import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import './AdminUnified.css';

const AdminCourses = () => {
  const [dataList, setDataList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    course_id: '',
    course_name: '',
    credits: '',
    semester: ''
  });

  const fetchData = () => {
    fetch('http://localhost:5001/courses')
      .then(res => res.json())
      .then(data => {
        if(Array.isArray(data)) setDataList(data);
      })
      .catch(console.error);
  };

  useEffect(() => {
    fetchData();
    gsap.fromTo('.stagger-item', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 });
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const resp = await fetch('http://localhost:5001/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          credits: parseInt(formData.credits),
          semester: parseInt(formData.semester)
        })
      });
      if (resp.ok) {
        setSuccessMsg('Course saved successfully!');
        setFormData({ course_id: '', course_name: '', credits: '', semester: '' });
        fetchData();
        setTimeout(() => setSuccessMsg(''), 3000);
      } else alert('Failed to add record.');
    } catch (error) {
      alert('Network error.');
    } finally { setIsSubmitting(false); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        <div className="stagger-item">
          <h1 className="page-title">Course Management</h1>
          <p className="page-subtitle">Add and manage curriculum courses globally.</p>
        </div>

        <div className="unified-container stagger-item">
          <div className="unified-form-section">
            <h3 className="text-sm font-bold text-primary mb-4" style={{textTransform:'uppercase'}}>+ Add New Course</h3>
            {successMsg && <div className="text-success text-sm mb-4 font-semibold">{successMsg}</div>}
            
            <form onSubmit={handleSubmit} className="unified-form-grid">
              <div className="unified-form-group">
                <label>Course ID (e.g. CS101)</label>
                <input type="text" name="course_id" required value={formData.course_id} onChange={handleChange} className="unified-input" />
              </div>
              <div className="unified-form-group">
                <label>Course Name</label>
                <input type="text" name="course_name" required value={formData.course_name} onChange={handleChange} className="unified-input" />
              </div>
              <div className="unified-form-group">
                <label>Credits</label>
                <input type="number" name="credits" required value={formData.credits} onChange={handleChange} className="unified-input" />
              </div>
              <div className="unified-form-group">
                <label>Semester</label>
                <input type="number" name="semester" required value={formData.semester} onChange={handleChange} className="unified-input" />
              </div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{height: '38px', padding: '0 1rem'}}>
                {isSubmitting ? 'Saving...' : 'Save Course'}
              </button>
            </form>
          </div>

          <table className="data-table w-full text-left">
            <thead>
              <tr>
                <th>COURSE ID</th>
                <th>COURSE NAME</th>
                <th>CREDITS</th>
                <th>SEMESTER</th>
              </tr>
            </thead>
            <tbody>
              {dataList.map((c, i) => (
                <tr key={i}>
                  <td className="font-semibold text-primary">{c.course_id}</td>
                  <td>{c.course_name}</td>
                  <td>{c.credits}</td>
                  <td>{c.semester}</td>
                </tr>
              ))}
              {dataList.length === 0 && <tr><td colSpan="4" className="empty-state">No courses found. Add one above.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};
export default AdminCourses;
