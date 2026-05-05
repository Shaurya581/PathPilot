import React, { useEffect } from 'react';
import gsap from 'gsap';
import StudentNavbar from '../components/StudentNavbar';
import './LandingPage.css';

const LandingPage = () => {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo('.hero-subtitle', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
      .fromTo('.hero-title-line1', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-title-line2', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo('.hero-actions', { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }, '-=0.2')
      .fromTo('.hero-image', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.2');

    gsap.fromTo('.step-card', 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: '.how-it-works' }
    );
  }, []);

  return (
    <div className="public-layout">
      <StudentNavbar />
      
      <main className="landing-content">
        <section className="hero-section">
          <div className="hero-subtitle flex items-center justify-center gap-2">
            <span>&lt; YOUR CAREER NAVIGATOR &gt;</span>
          </div>
          
          <h1 className="hero-title">
            <div className="hero-title-line1">Charting Your</div>
            <div className="hero-title-line2">Future<span className="text-accent">Legacy.</span></div>
          </h1>
          
          <p className="hero-desc">
            Unlock personalized career paths with data-driven insights. From classroom to boardroom, PathPilot guides your professional evolution through a sanctuary of clarity.
          </p>
          
          <div className="hero-actions flex justify-center gap-4">
            <button className="btn btn-primary btn-large">Begin Your Journey</button>
            <button className="btn btn-secondary btn-large flex items-center gap-2">
              <span className="play-icon">▶</span> Watch How It Works
            </button>
          </div>
          
          <div className="hero-image-wrap">
            <div className="hero-image placeholder-image">
              <div className="mock-ui">
                <div className="flex justify-between p-4 border-b border-gray-700">
                  <div className="font-bold text-white">PathPilot</div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                  </div>
                </div>
                <div className="flex p-4 gap-4">
                  <div className="w-1/2 h-40 bg-gray-800 rounded-lg"></div>
                  <div className="w-1/2 h-40 bg-gray-800 rounded-lg"></div>
                </div>
              </div>
              <div className="floating-badge">
                <div className="badge-icon">Growth Path</div>
                <div className="font-bold">92% Match</div>
                <div className="progress-bar-sm"><div className="fill" style={{width: '92%'}}></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="how-it-works">
          <div className="text-center mb-12">
            <h2 className="section-title text-3xl mb-4">How it Works</h2>
            <p className="text-muted">Three simple steps to transition from uncertainty to professional mastery.</p>
          </div>
          
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon">📍</div>
              <h3 className="step-title">Discovery Phase</h3>
              <p className="step-desc">Our intelligent assessment maps your skills, passions, and core values to the global market landscape.</p>
              <a href="#" className="step-link">Learn more →</a>
            </div>
            <div className="step-card">
              <div className="step-icon">🛣️</div>
              <h3 className="step-title">Path Selection</h3>
              <p className="step-desc">Receive three distinct, data-backed career trajectories tailored to your personal growth velocity.</p>
              <a href="#" className="step-link">Learn more →</a>
            </div>
            <div className="step-card">
              <div className="step-icon">🚀</div>
              <h3 className="step-title">Execution & Mentorship</h3>
              <p className="step-desc">Get a day-by-day roadmap and connect with industry leaders who have walked the path before you.</p>
              <a href="#" className="step-link">Learn more →</a>
            </div>
          </div>
        </section>

        <section className="social-proof-section">
          <div className="proof-grid">
            <div className="proof-main-card">
              <h2 className="proof-title">Empowering<br/>Next-Gen Leaders</h2>
              <p className="proof-desc">Our community has achieved record-breaking placements in top-tier tech and creative firms.</p>
              <div className="stats-row">
                <div>
                  <div className="huge-stat">50k+</div>
                  <div className="stat-label">CAREERS LAUNCHED</div>
                </div>
                <div>
                  <div className="huge-stat">98%</div>
                  <div className="stat-label">SUCCESS RATE</div>
                </div>
              </div>
            </div>
            
            <div className="proof-side-cards">
              <div className="side-card">
                <div>
                  <h3 className="font-bold mb-1">Expert-Led Insights</h3>
                  <p className="text-xs text-muted">Weekly seminars with Fortune 500 Executives</p>
                </div>
                <div className="avatar-group">
                  <img src="https://ui-avatars.com/api/?name=A" />
                  <img src="https://ui-avatars.com/api/?name=B" />
                  <div className="avatar-plus">+12</div>
                </div>
              </div>
              <div className="side-card-split">
                <div className="side-card inner text-center">
                  <div className="mb-2 text-2xl">🏆</div>
                  <div className="font-bold text-sm">Top 10 EdTech 2024</div>
                </div>
                <div className="side-card inner text-center">
                  <div className="mb-2 text-2xl">✓</div>
                  <div className="font-bold text-sm">ISO Certified Guidance</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section text-center">
          <h2 className="section-title text-3xl mb-4">Ready to find your path?</h2>
          <p className="text-muted mb-8 max-w-lg mx-auto">Join the future of career guidance. Start your personalized assessment today and unlock your potential.</p>
          <button className="btn btn-primary btn-large">Get Started for Free</button>
        </section>
      </main>

      <footer className="footer border-t border-gray-200 mt-20 pt-10 pb-10">
        <div className="max-w-6xl mx-auto px-4 flex justify-between">
          <div className="w-1/3">
            <div className="brand-logo mb-4">PathPilot</div>
            <p className="text-sm text-muted mb-4">A comprehensive platform designed to navigate the complexities of modern professional growth.</p>
            <div className="flex gap-4 text-muted">
              <span>🌐</span> <span>✉️</span>
            </div>
          </div>
          <div className="flex gap-12">
            <div>
              <h4 className="font-bold text-xs uppercase mb-4 tracking-wider">Company</h4>
              <ul className="text-sm text-muted flex flex-col gap-2">
                <li>About Us</li>
                <li>Careers</li>
                <li>Contact Support</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase mb-4 tracking-wider">Legal</h4>
              <ul className="text-sm text-muted flex flex-col gap-2">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase mb-4 tracking-wider">Newsletter</h4>
              <p className="text-sm text-muted mb-4">Get career tips and industry insights directly to your inbox.</p>
              <div className="flex">
                <input type="email" placeholder="email@example.com" className="px-4 py-2 border rounded-l-full bg-surface w-full" />
                <button className="btn btn-primary rounded-l-none rounded-r-full">Join</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
