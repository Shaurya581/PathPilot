import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import './AdminUnified.css';

const AdminPlacements = () => {
  const [dataList, setDataList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    placement_id: '',
    student_id: '',
    company_id: '',
    offer_date: '',
    package_lpa: '',
    role: '',
    status: 'Offered'
  });

  const fetchData = () => {
    fetch('http://localhost:5001/placements')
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
      const resp = await fetch('http://localhost:5001/placements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          placement_id: parseInt(formData.placement_id),
          student_id: parseInt(formData.student_id),
          company_id: parseInt(formData.company_id),
          package_lpa: parseInt(formData.package_lpa)
        })
      });
      if (resp.ok) {
        setSuccessMsg('Placement saved successfully!');
        setFormData({ placement_id: '', student_id: '', company_id: '', offer_date: '', package_lpa: '', role: '', status: 'Offered' });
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
          <h1 className="page-title">Placement Records</h1>
          <p className="page-subtitle">Track job offers and student recruitment statuses.</p>
        </div>

        <div className="unified-container stagger-item">
          <div className="unified-form-section">
            <h3 className="text-sm font-bold text-primary mb-4" style={{textTransform:'uppercase'}}>+ Add Placement</h3>
            {successMsg && <div className="text-success text-sm mb-4 font-semibold">{successMsg}</div>}
            <form onSubmit={handleSubmit} className="unified-form-grid">
              <div className="unified-form-group"><label>Placement ID</label><input type="number" name="placement_id" required value={formData.placement_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Student ID</label><input type="number" name="student_id" required value={formData.student_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Company ID</label><input type="number" name="company_id" required value={formData.company_id} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Offer Date</label><input type="date" name="offer_date" required value={formData.offer_date} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Package (LPA)</label><input type="number" name="package_lpa" required value={formData.package_lpa} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group"><label>Role</label><input type="text" name="role" required value={formData.role} onChange={handleChange} className="unified-input" /></div>
              <div className="unified-form-group">
                <label>Status</label>
                <select name="status" required value={formData.status} onChange={handleChange} className="unified-input">
                  <option value="Offered">Offered</option><option value="Accepted">Accepted</option><option value="Rejected">Rejected</option>
                </select>
              </div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{height: '38px', padding: '0 1rem'}}>{isSubmitting ? 'Saving...' : 'Save'}</button>
            </form>
          </div>

          <table className="data-table w-full text-left">
            <thead>
              <tr><th>PLACEMENT ID</th><th>STUDENT ID</th><th>COMPANY ID</th><th>ROLE</th><th>PACKAGE</th><th>STATUS</th></tr>
            </thead>
            <tbody>
              {dataList.map((p, i) => (
                <tr key={i}>
                  <td className="font-semibold text-primary">{p.placement_id}</td>
                  <td>{p.student_id}</td><td>{p.company_id}</td><td>{p.role}</td><td className="font-medium text-success">{p.package_lpa} LPA</td>
                  <td><span className="badge-pill bg-gray-100 px-2 py-1 rounded text-xs border">{p.status}</span></td>
                </tr>
              ))}
              {dataList.length === 0 && <tr><td colSpan="6" className="empty-state">No placements found.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};
export default AdminPlacements;
