import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import StudentNavbar from '../components/StudentNavbar';
import './StudentProfile.css';

const StudentProfile = () => {
  const profileRef = useRef(null);

  useEffect(() => {
    gsap.fromTo('.profile-stagger', 
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
    );
  }, []);

  return (
    <div className="public-layout bg-main" ref={profileRef}>
      <StudentNavbar />
      
      <main className="profile-content">
        <div className="profile-header-card profile-stagger">
          <div className="flex gap-6 items-center">
            <div className="avatar-large-wrap relative">
              <img src="https://ui-avatars.com/api/?name=Alex+Chen&background=A5E6D8&color=121A33&size=120" className="avatar-large rounded-2xl" alt="Alex Chen" />
              <div className="edit-btn">✎</div>
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-primary mb-1">Alex Chen</h1>
                  <p className="text-muted text-sm mb-4">Computer Science & Business Analytics @ Stanford University</p>
                  <div className="flex gap-2 mb-6">
                    <span className="badge-chip">AI Ethics</span>
                    <span className="badge-chip">FinTech</span>
                    <span className="badge-chip">Sustainable Systems</span>
                  </div>
                </div>
                <button className="btn btn-primary">Download Portfolio</button>
              </div>

              <div className="flex gap-4">
                <div className="metric-box">
                  <div className="metric-label">GPA</div>
                  <div className="metric-val">3.92</div>
                </div>
                <div className="metric-box">
                  <div className="metric-label">CREDITS</div>
                  <div className="metric-val">112/120</div>
                </div>
                <div className="metric-box">
                  <div className="metric-label">CERTIFICATES</div>
                  <div className="metric-val">4</div>
                </div>
                <div className="metric-box">
                  <div className="metric-label">YEAR</div>
                  <div className="metric-val">Senior</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-grid">
          <div className="flex-col gap-6 profile-left">
            <div className="card-section profile-stagger">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="section-title">My Courses</h2>
                  <p className="text-sm text-muted">Active curriculum for Fall 2024</p>
                </div>
                <a href="#" className="text-accent text-sm font-semibold">View Schedule</a>
              </div>

              <div className="course-progress-list">
                <div className="course-prog-item">
                  <div className="prog-icon">{'</>'}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-primary">Advanced Neural Networks</div>
                    <div className="text-xs text-muted">CS402 • Professor Sarah Jenkins</div>
                  </div>
                  <div className="w-48">
                    <div className="progress-bg"><div className="progress-fill" style={{width: '85%'}}></div></div>
                    <div className="text-right text-xs font-semibold mt-1">85% Complete</div>
                  </div>
                </div>
                
                <div className="course-prog-item">
                  <div className="prog-icon">📈</div>
                  <div className="flex-1">
                    <div className="font-semibold text-primary">Global Macroeconomics</div>
                    <div className="text-xs text-muted">ECON301 • Professor Robert Vance</div>
                  </div>
                  <div className="w-48">
                    <div className="progress-bg"><div className="progress-fill" style={{width: '42%'}}></div></div>
                    <div className="text-right text-xs font-semibold mt-1">42% Complete</div>
                  </div>
                </div>

                <div className="course-prog-item">
                  <div className="prog-icon">🧠</div>
                  <div className="flex-1">
                    <div className="font-semibold text-primary">Behavioral Data Science</div>
                    <div className="text-xs text-muted">DS550 • Professor Emily Chen</div>
                  </div>
                  <div className="w-48">
                    <div className="progress-bg"><div className="progress-fill" style={{width: '95%'}}></div></div>
                    <div className="text-right text-xs font-semibold mt-1">95% Complete</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-section profile-stagger">
              <h2 className="section-title mb-6">Certificates</h2>
              <div className="flex gap-4">
                <div className="cert-card">
                  <div className="flex justify-between items-start mb-4">
                    <div className="cert-icon blue">☁️</div>
                    <span className="verified-badge">VERIFIED</span>
                  </div>
                  <div className="font-semibold text-primary mb-1">Google Cloud Professional</div>
                  <div className="text-xs text-muted mb-4">Issued Aug 2024 • Exp. 2026</div>
                  <a href="#" className="text-accent text-sm font-semibold">View Credential →</a>
                </div>
                <div className="cert-card">
                  <div className="flex justify-between items-start mb-4">
                    <div className="cert-icon blue">🎖️</div>
                    <span className="verified-badge">VERIFIED</span>
                  </div>
                  <div className="font-semibold text-primary mb-1">CFA Level 1 Foundations</div>
                  <div className="text-xs text-muted mb-4">Issued June 2024 • No Exp.</div>
                  <a href="#" className="text-accent text-sm font-semibold">View Credential →</a>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-right profile-stagger">
            <div className="career-goals-card mb-6">
              <h2 className="text-xl font-bold text-white mb-6">Career Goals</h2>
              <div className="timeline-wrap">
                <div className="timeline-item completed">
                  <div className="timeline-dot">✓</div>
                  <div className="timeline-content">
                    <div className="text-xs font-semibold mb-1 text-blue-200">Q4 2024</div>
                    <div className="font-bold text-white mb-1">Tech Internship</div>
                    <p className="text-xs text-blue-100">Secure a position at a Tier 1 Cloud provider.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="text-xs font-semibold mb-1 text-gray-400">Q2 2025</div>
                    <div className="font-bold text-white mb-1">Graduate Honors</div>
                    <p className="text-xs text-gray-300">Complete Capstone with distinction in FinTech.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="text-xs font-semibold mb-1 text-gray-400">2026</div>
                    <div className="font-bold text-white mb-1">Junior Analyst</div>
                    <p className="text-xs text-gray-300">Full-time transition into Quantitative Analysis.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-section">
              <h3 className="font-bold mb-4">Discovery</h3>
              <div className="flex gap-3 mb-4 items-center">
                <div className="icon-badge">✨</div>
                <div>
                  <div className="text-sm font-bold">Suggested Path</div>
                  <div className="text-xs text-muted">Algorithmic Trading Specialist</div>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <div className="icon-badge">👥</div>
                <div>
                  <div className="text-sm font-bold">Mentors</div>
                  <div className="text-xs text-muted">3 Active Connections</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer text-center py-6 border-t border-gray-200 mt-10">
        <p className="text-xs text-muted">© 2024 PathPilot Career Guidance. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default StudentProfile;
