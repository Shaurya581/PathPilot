import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { Download, MoreHorizontal, TrendingUp } from 'lucide-react';
import './AdminDashboard.css';

const engagementData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 500 },
  { name: 'Wed', value: 450 },
  { name: 'Thu', value: 600 },
  { name: 'Fri', value: 650 },
  { name: 'Sat', value: 750 },
  { name: 'Sun', value: 500 },
];

const AdminDashboard = () => {
  const containerRef = useRef();

  useEffect(() => {
    // GSAP Stagger animation for cards
    gsap.fromTo('.stat-card', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
    );
    gsap.fromTo('.section-animate',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
    );
  }, []);

  return (
    <div className="admin-layout" ref={containerRef}>
      <AdminSidebar />
      <main className="admin-content">
        <div className="dashboard-header">
          <div>
            <h1 className="page-title">Executive Overview</h1>
            <p className="page-subtitle">Manage educational pathways and track candidate success metrics.</p>
          </div>
          <button className="btn btn-secondary flex items-center gap-2">
            <Download size={16} />
            Export Student Data
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3 className="stat-title">TOTAL STUDENTS</h3>
            <div className="stat-value">12,482</div>
            <div className="stat-trend text-accent flex items-center gap-2">
              <TrendingUp size={14} /> +14.2% from last month
            </div>
          </div>
          <div className="stat-card">
            <h3 className="stat-title">ACTIVE COURSES</h3>
            <div className="stat-value">84</div>
            <div className="stat-trend text-accent flex items-center gap-2">
              <span className="dot"></span> 6 new added this week
            </div>
          </div>
          <div className="stat-card">
            <h3 className="stat-title">PLACEMENT RATE</h3>
            <div className="stat-value">92.4%</div>
            <div className="stat-trend text-accent flex items-center gap-2">
              <span className="check">✓</span> Target reached
            </div>
          </div>
          <div className="stat-card">
            <h3 className="stat-title">CERTIFICATIONS ISSUED</h3>
            <div className="stat-value">5,024</div>
            <div className="stat-trend text-success flex items-center gap-2">
              <span className="dot"></span> Platform High
            </div>
          </div>
        </div>

        <div className="dashboard-main-grid section-animate">
          <div className="course-management">
            <div className="flex justify-between items-center mb-4">
              <h2 className="section-title">Course Management</h2>
              <a href="#" className="view-all text-accent">View All</a>
            </div>
            
            <table className="data-table">
              <thead>
                <tr>
                  <th>COURSE TITLE</th>
                  <th>INSTRUCTORS</th>
                  <th>STATUS</th>
                  <th>ENROLLMENT</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="course-info">
                      <div className="icon-box blue">{}</div>
                      <div>
                        <div className="course-name">Advanced Data Structures</div>
                        <div className="course-dept">Computer Science</div>
                      </div>
                    </div>
                  </td>
                  <td>Dr. Aris Thorne</td>
                  <td><span className="badge active">Active</span></td>
                  <td>1,204</td>
                </tr>
                <tr>
                  <td>
                    <div className="course-info">
                      <div className="icon-box purple">{}</div>
                      <div>
                        <div className="course-name">UI/UX Design Systems</div>
                        <div className="course-dept">Digital Arts</div>
                      </div>
                    </div>
                  </td>
                  <td>Sarah Jenkins</td>
                  <td><span className="badge review">Review</span></td>
                  <td>856</td>
                </tr>
                <tr>
                  <td>
                    <div className="course-info">
                      <div className="icon-box green">~</div>
                      <div>
                        <div className="course-name">FinTech Regulations 2024</div>
                        <div className="course-dept">Finance</div>
                      </div>
                    </div>
                  </td>
                  <td>Marcus Vane</td>
                  <td><span className="badge active">Active</span></td>
                  <td>412</td>
                </tr>
                <tr>
                  <td>
                    <div className="course-info">
                      <div className="icon-box orange">🚀</div>
                      <div>
                        <div className="course-name">SaaS Product Strategy</div>
                        <div className="course-dept">Business</div>
                      </div>
                    </div>
                  </td>
                  <td>Elena Rodriguez</td>
                  <td><span className="badge draft">Draft</span></td>
                  <td>0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="side-panels">
            <div className="recent-activity mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="section-title">Recent Student Activity</h2>
                <MoreHorizontal size={20} className="text-muted cursor-pointer" />
              </div>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-avatar-wrap">
                    <img src="https://ui-avatars.com/api/?name=James+Wilson" className="activity-avatar" alt="User" />
                    <div className="activity-line"></div>
                  </div>
                  <div className="activity-content">
                    <div className="flex justify-between items-start w-full">
                      <div className="font-semibold text-sm">James Wilson</div>
                      <div className="text-xs text-muted">2m ago</div>
                    </div>
                    <p className="text-xs text-muted mt-1">Completed 'Python for Data Science'</p>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-avatar-wrap">
                    <img src="https://ui-avatars.com/api/?name=Mia+Chen" className="activity-avatar" alt="User" />
                    <div className="activity-line"></div>
                  </div>
                  <div className="activity-content">
                    <div className="flex justify-between items-start w-full">
                      <div className="font-semibold text-sm">Mia Chen</div>
                      <div className="text-xs text-muted">14m ago</div>
                    </div>
                    <p className="text-xs text-muted mt-1">Enrolled in 3 new certifications</p>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-avatar-wrap">
                    <img src="https://ui-avatars.com/api/?name=David+Okafor" className="activity-avatar" alt="User" />
                    <div className="activity-line"></div>
                  </div>
                  <div className="activity-content">
                    <div className="flex justify-between items-start w-full">
                      <div className="font-semibold text-sm">David Okafor</div>
                      <div className="text-xs text-muted">1h ago</div>
                    </div>
                    <p className="text-xs text-muted mt-1">Updated placement preferences</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="engagement-trends">
              <h2 className="section-title mb-4">Engagement Trends</h2>
              <div style={{ width: '100%', height: '160px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={engagementData}>
                    <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                    <Bar dataKey="value" fill="#b0bdef" radius={[4, 4, 4, 4]} activeBar={{ fill: '#3754DB' }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-xs text-muted mt-4">Peak activity recorded during European business hours.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
