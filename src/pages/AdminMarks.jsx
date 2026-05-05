import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import './AdminUnified.css';

const AdminMarks = () => {
  const [dataList, setDataList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    mark_id: '',
    student_id: '',
    course_id: '',
    score: '',
    grade: '',
    semester: ''
  });

  const fetchData = () => {
    fetch('http://localhost:5001/marks')
      .then(res => res.json())
      .then(data => { if(Array.isArray(data)) setDataList(data); })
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
      const resp = await fetch('http://localhost:5001/marks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          mark_id: parseInt(formData.mark_id),
          student_id: parseInt(formData.student_id),
          score: parseInt(formData.score),
          semester: parseInt(formData.semester)
        })
      });
      if (resp.ok) {
        setSuccessMsg('Mark recorded successfully!');
        setFormData({ mark_id: '', student_id: '', course_id: '', score: '', grade: '', semester: '' });
        fetchData();
        setTimeout(() => setSuccessMsg(''), 3000);
      } else alert('Failed to add record.');
    } catch (error) { alert('Network error.'); } finally { setIsSubmitting(false); }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        <div className="stagger-item">
          <h1 className="page-title">Grade Records</h1>
          <p className="page-subtitle">Track academic scores across modules.</p>
        </div>

        <div className="unified-container stagger-item">
          <div className="unified-form-section">
            <h3 className="text-sm font-bold text-primary mb-4" style={{textTransform:'uppercase'}}>+ Add Score</h3>
            {successMsg && <div className="text-success text-sm mb-4 font-semibold">{successMsg}</div>}
            <form onSubmit={handleSubmit} className="unified-form-grid">
              <div className="unified-form-group"><label>Mark ID</label><input type="number" name="mark_id" required value={formData.mark_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Student ID</label><input type="number" name="student_id" required value={formData.student_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Course ID</label><input type="text" name="course_id" required value={formData.course_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Score (100)</label><input type="number" max="100" name="score" required value={formData.score} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Grade</label><input type="text" maxLength="2" name="grade" required value={formData.grade} onChange={handleChange} className="unified-input" placeholder="e.g. A" /></div>
              <div className="unified-form-group"><label>Semester</label><input type="number" name="semester" required value={formData.semester} onChange={handleChange} className="unified-input" /></div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{height: '38px', padding: '0 1rem'}}>{isSubmitting ? 'Saving...' : 'Save'}</button>
            </form>
          </div>

          <table className="data-table w-full text-left">
            <thead>
              <tr><th>MARK ID</th><th>STUDENT ID</th><th>COURSE ID</th><th>SCORE</th><th>GRADE</th><th>SEM</th></tr>
            </thead>
            <tbody>
              {dataList.map((m, i) => (
                <tr key={i}>
                  <td className="font-semibold text-primary">{m.mark_id}</td>
                  <td>{m.student_id}</td><td className="font-semibold">{m.course_id}</td>
                  <td><div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden mt-1"><div className="bg-accent h-full" style={{width: `${m.score}%`}}></div></div><span className="text-xs text-muted mt-1">{m.score}/100</span></td>
                  <td className="font-bold text-accent">{m.grade}</td><td>{m.semester}</td>
                </tr>
              ))}
              {dataList.length === 0 && <tr><td colSpan="6" className="empty-state">No mark records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};
export default AdminMarks;
