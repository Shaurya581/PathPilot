import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import './AdminUnified.css';

const AdminGuidance = () => {
  const [dataList, setDataList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    guidance_id: '',
    student_id: '',
    skill_gap: '',
    recommended: '',
    generated_on: '',
    priority: 'Medium'
  });

  const fetchData = () => {
    fetch('http://localhost:5001/guidance')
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
      const resp = await fetch('http://localhost:5001/guidance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          guidance_id: parseInt(formData.guidance_id),
          student_id: parseInt(formData.student_id)
        })
      });
      if (resp.ok) {
        setSuccessMsg('Guidance record saved!');
        setFormData({ guidance_id: '', student_id: '', skill_gap: '', recommended: '', generated_on: '', priority: 'Medium' });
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
          <h1 className="page-title">Career Guidance Tracker</h1>
          <p className="page-subtitle">Identify skill gaps and suggest development tracks.</p>
        </div>

        <div className="unified-container stagger-item">
          <div className="unified-form-section">
            <h3 className="text-sm font-bold text-primary mb-4" style={{textTransform:'uppercase'}}>+ Register Report</h3>
            {successMsg && <div className="text-success text-sm mb-4 font-semibold">{successMsg}</div>}
            <form onSubmit={handleSubmit} className="unified-form-grid" style={{gridTemplateColumns: 'minmax(150px, 1fr) minmax(150px, 1fr) minmax(200px, 2fr) minmax(200px, 2fr) 1fr 1fr 150px'}}>
              <div className="unified-form-group"><label>ID</label><input type="number" name="guidance_id" required value={formData.guidance_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Std ID</label><input type="number" name="student_id" required value={formData.student_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Skill Gap Detected</label><input type="text" name="skill_gap" required value={formData.skill_gap} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Recommended Action</label><input type="text" name="recommended" required value={formData.recommended} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Date</label><input type="date" name="generated_on" required value={formData.generated_on} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group">
                <label>Priority</label>
                <select name="priority" required value={formData.priority} onChange={handleChange} className="unified-input">
                  <option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option>
                </select>
              </div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{height: '38px', padding: '0 1rem', width:'100%'}}>{isSubmitting ? 'Saving...' : 'Save'}</button>
            </form>
          </div>

          <table className="data-table w-full text-left">
            <thead>
              <tr><th>GUIDANCE ID</th><th>STUDENT</th><th>SKILL GAP</th><th>RECOMMENDED PATH</th><th>PRIORITY</th></tr>
            </thead>
            <tbody>
              {dataList.map((g, i) => (
                <tr key={i}>
                  <td className="font-semibold text-primary">{g.guidance_id}</td>
                  <td>{g.student_id}</td>
                  <td className="text-muted text-sm">{g.skill_gap}</td>
                  <td className="text-accent text-sm font-medium">{g.recommended}</td>
                  <td><span className={`badge-pill text-xs px-2 py-1 rounded ${g.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-gray-100'}`}>{g.priority}</span></td>
                </tr>
              ))}
              {dataList.length === 0 && <tr><td colSpan="5" className="empty-state">No guidance records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};
export default AdminGuidance;
