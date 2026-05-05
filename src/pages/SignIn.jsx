import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { NavLink, useNavigate } from 'react-router-dom';
import './SignIn.css';

const SignIn = () => {
  const containerRef = useRef();
  const navigate = useNavigate();
  const [authData, setAuthData] = useState({ email: '', password: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo('.sign-in-image-side', { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .fromTo('.form-content-wrap', { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .fromTo('.form-stagger', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, '-=0.4');
  }, []);

  const handleChange = (e) => setAuthData({ ...authData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const resp = await fetch('http://localhost:5001/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authData)
      });
      const data = await resp.json();
      if (resp.ok) {
        localStorage.setItem('pathpilot_user', JSON.stringify(data));
        if (data.role === 'admin') navigate('/admin');
        else navigate('/student/dashboard');
      } else setErrorMsg(data.error || 'Invalid login');
    } catch { setErrorMsg('Network error checking backend'); }
    setIsSubmitting(false);
  };


  return (
    <div className="sign-in-layout" ref={containerRef}>
      <div className="sign-in-image-side">
        <div className="image-overlay">
          <NavLink to="/" className="brand-logo-white mb-auto block">PathPilot</NavLink>
          <div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">Chart Your Future.<br/>Build Your Legacy.</h2>
            <p className="text-blue-100 max-w-sm mb-8">Join thousands of professionals navigating their ideal career trajectories with data-driven clarity.</p>
            
            <div className="flex gap-4">
              <div className="avatar-group">
                <img src="https://ui-avatars.com/api/?name=J&background=random" alt="user" />
                <img src="https://ui-avatars.com/api/?name=M&background=random" alt="user" />
                <img src="https://ui-avatars.com/api/?name=D&background=random" alt="user" />
              </div>
              <div className="text-sm text-blue-100 flex items-center">Join 50k+ Leaders</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="sign-in-form-side">
        <div className="form-content-wrap">
          <div className="form-header form-stagger">
            <h1 className="text-3xl font-bold text-primary mb-2">Welcome Back</h1>
            <p className="text-muted">Enter your credentials to access your account.</p>
          </div>
          
          <form className="sign-in-form pt-8" onSubmit={handleSubmit}>
            {errorMsg && <div className="text-red-500 font-semibold text-sm mb-4 bg-red-50 p-3 rounded">{errorMsg}</div>}
            
            <div className="form-group form-stagger">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" value={authData.email} onChange={handleChange} required className="form-input" placeholder="e.g. admin@pathpilot.com" />
            </div>
            
            <div className="form-group form-stagger">
              <div className="flex justify-between w-full">
                <label className="form-label">Password (Student ID)</label>
                <a href="#" className="forgot-link text-xs">Forgot password?</a>
              </div>
              <input type="password" name="password" value={authData.password} onChange={handleChange} required className="form-input" placeholder="e.g. 101 or admin123" />
            </div>
            
            <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full form-stagger mt-4 py-3 text-base">
              {isSubmitting ? 'Authenticating...' : 'Sign In'}
            </button>
            
            <div className="divider flex items-center gap-4 my-8 form-stagger">
              <div className="h-px bg-gray-200 flex-1"></div>
              <span className="text-xs text-muted uppercase font-bold tracking-wider">Or continue with</span>
              <div className="h-px bg-gray-200 flex-1"></div>
            </div>
            
            <div className="flex gap-4 form-stagger">
              <button type="button" className="social-btn flex-1 flex justify-center items-center gap-2">
                Google
              </button>
              <button type="button" className="social-btn flex-1 flex justify-center items-center gap-2">
                LinkedIn
              </button>
            </div>
          </form>
          
          <p className="text-center text-sm text-muted mt-12 form-stagger">
            Don't have an account? <a href="#" className="font-semibold text-accent">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
