import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AdminSidebar from '../components/AdminSidebar';
import { TrendingUp, Briefcase } from 'lucide-react';
import './PlacementStats.css';

const PlacementStats = () => {
  const containerRef = useRef();

  useEffect(() => {
    gsap.fromTo('.stat-card', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
    );
    gsap.fromTo('.stats-section-animate',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
    );
    gsap.fromTo('.progress-fill',
      { width: 0 },
      { width: (i, target) => target.getAttribute('data-width'), duration: 1.5, ease: 'power3.out', delay: 0.6 }
    );
  }, []);

  return (
    <div className="admin-layout" ref={containerRef}>
      <AdminSidebar />
      <main className="admin-content">
        <div className="dashboard-header">
          <div>
            <h1 className="page-title">Placement Statistics</h1>
            <p className="page-subtitle">Detailed analytical overview of career outcomes, salary distributions, and industrial partnerships for the 2023-2024 academic cycle.</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <TrendingUp size={24} className="text-accent mb-4" />
            <div className="stat-title">Employment Rate</div>
            <div className="stat-value">94.2%</div>
            <div className="stat-trend text-success">
              ↑ 2.4% vs LY
            </div>
          </div>
          <div className="stat-card">
            <span className="text-accent mb-4" style={{fontSize: '24px'}}>💵</span>
            <div className="stat-title">Average Salary</div>
            <div className="stat-value">$82k</div>
            <div className="stat-trend text-success">
              ↑ $5.1k growth
            </div>
          </div>
          <div className="stat-card">
            <Briefcase size={24} className="text-accent mb-4" />
            <div className="stat-title">Top Offer</div>
            <div className="stat-value">$156k</div>
            <div className="stat-trend text-muted">
              Fortune 500 Tech Firm
            </div>
          </div>
          <div className="stat-card">
            <span className="text-accent mb-4" style={{fontSize: '24px'}}>🤝</span>
            <div className="stat-title">Partner Companies</div>
            <div className="stat-value">120+</div>
            <div className="stat-trend text-success">
              + 15 New partners
            </div>
          </div>
        </div>

        <div className="dashboard-main-grid stats-section-animate">
          <div className="salary-distribution">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="section-title">Salary Distribution</h2>
                <p className="text-sm text-muted">Annual packages across different experience brackets</p>
              </div>
              <div className="flex gap-2">
                <button className="badge review cursor-pointer">2023</button>
                <button className="badge active cursor-pointer">2024</button>
              </div>
            </div>
            
            <div className="salary-bars-container">
              <div className="salary-bar-wrap">
                <div className="salary-bar" style={{height: '20%'}}></div>
                <div className="salary-label">40k-60k</div>
              </div>
              <div className="salary-bar-wrap">
                <div className="salary-bar" style={{height: '40%'}}></div>
                <div className="salary-label">60k-80k</div>
              </div>
              <div className="salary-bar-wrap">
                <div className="salary-bar active" style={{height: '80%'}}>
                  <div className="bar-tag">34%</div>
                </div>
                <div className="salary-label">80k-100k</div>
              </div>
              <div className="salary-bar-wrap">
                <div className="salary-bar" style={{height: '50%'}}></div>
                <div className="salary-label">100k-120k</div>
              </div>
              <div className="salary-bar-wrap">
                <div className="salary-bar" style={{height: '15%'}}></div>
                <div className="salary-label">120k+</div>
              </div>
            </div>
          </div>

          <div className="top-industries">
            <h2 className="section-title mb-6">Top Hiring Industries</h2>
            
            <div className="industry-item">
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>Software Engineering</span>
                <span>42%</span>
              </div>
              <div className="progress-bg">
                <div className="progress-fill" data-width="42%"></div>
              </div>
            </div>
            <div className="industry-item">
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>Data Analytics</span>
                <span>28%</span>
              </div>
              <div className="progress-bg">
                <div className="progress-fill" data-width="28%"></div>
              </div>
            </div>
            <div className="industry-item">
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>Digital Marketing</span>
                <span>15%</span>
              </div>
              <div className="progress-bg">
                <div className="progress-fill" data-width="15%"></div>
              </div>
            </div>
            <div className="industry-item">
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>FinTech</span>
                <span>10%</span>
              </div>
              <div className="progress-bg">
                <div className="progress-fill" data-width="10%"></div>
              </div>
            </div>

            <a href="#" className="view-detailed mt-6 text-accent font-medium text-sm inline-block">View Detailed Report →</a>
          </div>
        </div>

        <div className="premium-partners stats-section-animate mt-8">
          <h2 className="section-title mb-4">Premium Hiring Partners</h2>
          <div className="partners-grid">
            <div className="partner-logo">LOGO</div>
            <div className="partner-logo">LOGO</div>
            <div className="partner-logo">LOGO</div>
            <div className="partner-logo">LOGO</div>
            <div className="partner-logo">LOGO</div>
            <div className="partner-logo more">+45 More Partners</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PlacementStats;
