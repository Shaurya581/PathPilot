import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import './AdminUnified.css';

const AdminSkillTests = () => {
  const [dataList, setDataList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    test_id: '',
    student_id: '',
    test_type: 'Aptitude',
    score: '',
    test_date: ''
  });

  const fetchData = () => {
    fetch('http://localhost:5001/skill-tests')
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
      const resp = await fetch('http://localhost:5001/skill-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          test_id: parseInt(formData.test_id),
          student_id: parseInt(formData.student_id),
          score: parseInt(formData.score)
        })
      });
      if (resp.ok) {
        setSuccessMsg('Skill Test logged!');
        setFormData({ test_id: '', student_id: '', test_type: 'Aptitude', score: '', test_date: '' });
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
          <h1 className="page-title">Skill Assessments</h1>
          <p className="page-subtitle">Log soft skills, coding ratings and technical aptitude.</p>
        </div>

        <div className="unified-container stagger-item">
          <div className="unified-form-section">
            <h3 className="text-sm font-bold text-primary mb-4" style={{textTransform:'uppercase'}}>+ Register Test Data</h3>
            {successMsg && <div className="text-success text-sm mb-4 font-semibold">{successMsg}</div>}
            <form onSubmit={handleSubmit} className="unified-form-grid">
              <div className="unified-form-group"><label>Test ID</label><input type="number" name="test_id" required value={formData.test_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Student ID</label><input type="number" name="student_id" required value={formData.student_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group">
                <label>Test Type</label>
                <select name="test_type" required value={formData.test_type} onChange={handleChange} className="unified-input">
                  <option value="Aptitude">Aptitude</option><option value="Coding">Coding</option><option value="Communication">Communication</option>
                </select>
              </div>
              <div className="unified-form-group"><label>Score (100)</label><input type="number" name="score" required value={formData.score} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Date Conducted</label><input type="date" name="test_date" required value={formData.test_date} onChange={handleChange} className="unified-input" /></div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{height: '38px', padding: '0 1rem'}}>{isSubmitting ? 'Saving...' : 'Save'}</button>
            </form>
          </div>

          <table className="data-table w-full text-left">
            <thead>
              <tr><th>TEST ID</th><th>STUDENT ID</th><th>TYPE</th><th>SCORE</th><th>DATE</th></tr>
            </thead>
            <tbody>
              {dataList.map((t, i) => (
                <tr key={i}>
                  <td className="font-semibold text-primary">{t.test_id}</td>
                  <td>{t.student_id}</td>
                  <td><span className="badge-pill bg-gray-100 px-2 py-1 rounded text-xs">{t.test_type}</span></td>
                  <td className="font-medium text-accent">{t.score}/100</td>
                  <td className="text-muted">{new Date(t.test_date).toLocaleDateString()}</td>
                </tr>
              ))}
              {dataList.length === 0 && <tr><td colSpan="5" className="empty-state">No skill tests loaded.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};
export default AdminSkillTests;
