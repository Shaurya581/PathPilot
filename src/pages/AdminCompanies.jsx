import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import './AdminUnified.css';

const AdminCompanies = () => {
  const [dataList, setDataList] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    company_id: '',
    company_name: '',
    sector: '',
    min_cgpa: '',
    location: ''
  });

  const fetchData = () => {
    fetch('http://localhost:5001/companies')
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
      const resp = await fetch('http://localhost:5001/companies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          company_id: parseInt(formData.company_id),
          min_cgpa: parseInt(formData.min_cgpa)
        })
      });
      if (resp.ok) {
        setSuccessMsg('Company saved successfully!');
        setFormData({ company_id: '', company_name: '', sector: '', min_cgpa: '', location: '' });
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
          <h1 className="page-title">Company Partners</h1>
          <p className="page-subtitle">Manage hiring companies and recruitment criteria.</p>
        </div>

        <div className="unified-container stagger-item">
          <div className="unified-form-section">
            <h3 className="text-sm font-bold text-primary mb-4" style={{textTransform:'uppercase'}}>+ Add Company</h3>
            {successMsg && <div className="text-success text-sm mb-4 font-semibold">{successMsg}</div>}
            <form onSubmit={handleSubmit} className="unified-form-grid">
              <div className="unified-form-group">
                <label>Company ID</label>
                <input type="number" name="company_id" required value={formData.company_id} onChange={handleChange} className="unified-input" />
              </div>
              <div className="unified-form-group">
                <label>Name</label>
                <input type="text" name="company_name" required value={formData.company_name} onChange={handleChange} className="unified-input" />
              </div>
              <div className="unified-form-group">
                <label>Sector</label>
                <input type="text" name="sector" required value={formData.sector} onChange={handleChange} className="unified-input" placeholder="e.g. IT, Finance" />
              </div>
              <div className="unified-form-group">
                <label>Min CGPA</label>
                <input type="number" name="min_cgpa" required value={formData.min_cgpa} onChange={handleChange} className="unified-input" />
              </div>
              <div className="unified-form-group">
                <label>Location</label>
                <input type="text" name="location" required value={formData.location} onChange={handleChange} className="unified-input" />
              </div>
              <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{height: '38px', padding: '0 1rem'}}>
                {isSubmitting ? 'Saving...' : 'Save'}
              </button>
            </form>
          </div>

          <table className="data-table w-full text-left">
            <thead>
              <tr>
                <th>ID</th>
                <th>COMPANY NAME</th>
                <th>SECTOR</th>
                <th>MIN CGPA</th>
                <th>LOCATION</th>
              </tr>
            </thead>
            <tbody>
              {dataList.map((c, i) => (
                <tr key={i}>
                  <td className="font-semibold text-primary">{c.company_id}</td>
                  <td>{c.company_name}</td>
                  <td><span className="badge-pill bg-gray-100 px-2 py-1 rounded text-xs">{c.sector}</span></td>
                  <td className="font-medium">{c.min_cgpa}</td>
                  <td className="text-muted">{c.location}</td>
                </tr>
              ))}
              {dataList.length === 0 && <tr><td colSpan="5" className="empty-state">No companies found.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};
export default AdminCompanies;
