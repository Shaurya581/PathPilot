import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import { ArrowLeft, Save } from 'lucide-react';
import './AddStudent.css';

const AddStudent = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  
  const [formData, setFormData] = useState({
    student_id: '',
    name: '',
    email: '',
    department: '',
    batch_year: '',
    cgpa: '',
    gender: 'M'
  });

  useEffect(() => {
    gsap.fromTo('.stagger-form', 
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:5001/addstudents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          student_id: parseInt(formData.student_id),
          batch_year: parseInt(formData.batch_year),
          cgpa: parseFloat(formData.cgpa)
        })
      });

      if (response.ok) {
        setSuccessMsg('Student successfully added to the database!');
        setTimeout(() => {
          navigate('/admin/students');
        }, 1500);
      } else {
        alert('Failed to add student. Please check the ID.');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Network error - Is your backend server running?');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <main className="admin-content">
        
        <div className="flex items-center gap-4 mb-6 stagger-form">
          <button onClick={() => navigate('/admin/students')} className="back-btn">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="page-title" style={{marginBottom: 0}}>Add New Student</h1>
            <p className="page-subtitle">Register a candidate into the platform database.</p>
          </div>
        </div>

        {successMsg && (
          <div className="success-banner stagger-form mb-6">{successMsg}</div>
        )}

        <form className="add-student-form stagger-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            
            <div className="form-group-db">
              <label>Student ID (Number)</label>
              <input type="number" name="student_id" required value={formData.student_id} onChange={handleChange} placeholder="e.g. 101" />
            </div>

            <div className="form-group-db">
              <label>Full Name</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="e.g. John Doe" />
            </div>

            <div className="form-group-db">
              <label>Email Address</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john.doe@example.com" />
            </div>

            <div className="form-group-db">
              <label>Department</label>
              <select name="department" required value={formData.department} onChange={handleChange}>
                <option value="">Select a Program</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Data Analytics">Data Analytics</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="IT">IT</option>
                <option value="Business Strategy">Business Strategy</option>
                <option value="Finance">Finance</option>
              </select>
            </div>

            <div className="form-group-db">
              <label>Batch Year</label>
              <input type="number" name="batch_year" required value={formData.batch_year} onChange={handleChange} placeholder="e.g. 2024" />
            </div>

            <div className="form-group-db">
              <label>CGPA</label>
              <input type="number" step="0.1" max="10" name="cgpa" required value={formData.cgpa} onChange={handleChange} placeholder="e.g. 8.5" />
            </div>

            <div className="form-group-db full-width">
              <label>Gender</label>
              <div className="radio-group-db">
                <label className="radio-label">
                  <input type="radio" name="gender" value="M" checked={formData.gender === 'M'} onChange={handleChange} /> Male
                </label>
                <label className="radio-label">
                  <input type="radio" name="gender" value="F" checked={formData.gender === 'F'} onChange={handleChange} /> Female
                </label>
                <label className="radio-label">
                  <input type="radio" name="gender" value="O" checked={formData.gender === 'O'} onChange={handleChange} /> Other
                </label>
              </div>
            </div>

          </div>

          <div className="form-actions mt-8 pt-6 border-t border-gray-200 flex justify-end gap-4">
            <button type="button" onClick={() => navigate('/admin/students')} className="btn btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary flex items-center gap-2">
              <Save size={18} />
              {isSubmitting ? 'Saving...' : 'Save Student'}
            </button>
          </div>
        </form>

      </main>
    </div>
  );
};

export default AddStudent;
