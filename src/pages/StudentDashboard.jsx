import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { useNavigate } from 'react-router-dom';
import StudentNavbar from '../components/StudentNavbar';
import './StudentDashboard.css';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [guidanceList, setGuidanceList] = useState([]);
  const [studentInfo, setStudentInfo] = useState(null);
  
  // Filter States
  const [selectedCategories, setSelectedCategories] = useState(['Data Science', 'Engineering', 'AI', 'Design & UX', 'Marketing']);
  const [activeDifficulty, setActiveDifficulty] = useState('All');

  useEffect(() => {
    const userStr = localStorage.getItem('pathpilot_user');
    if (!userStr) {
      navigate('/signin');
      return;
    }
    const userObj = JSON.parse(userStr);
    if (userObj.role !== 'student') return navigate('/admin');

    fetch(`http://localhost:5001/recommendations/${userObj.user.student_id}`)
      .then(res => res.json())
      .then(data => {
        setCourses(data.courses || []);
        setEnrolledIds(data.enrolledIds || []);
        setGuidanceList(data.guidance || []);
        setStudentInfo(data.student);
        gsap.fromTo('.matches-stagger', 
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
        );
      })
      .catch(console.error);
  }, [navigate]);

  const handleEnroll = async (courseId) => {
    if (enrolledIds.includes(courseId)) return;
    
    try {
      const res = await fetch('http://localhost:5001/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: studentInfo.student_id,
          course_id: courseId
        })
      });
      if (res.ok) {
        setEnrolledIds([...enrolledIds, courseId]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleCategory = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter(c => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
    }
  };

  const filteredCourses = courses.filter(c => {
    const catMatch = selectedCategories.includes(c.category);
    const diffMatch = activeDifficulty === 'All' || c.difficulty === activeDifficulty;
    return catMatch && diffMatch;
  });

  return (
    <div className="public-layout bg-main">
      <StudentNavbar />
      
      <main className="matches-content flex gap-8">
        <aside className="filters-sidebar matches-stagger">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-primary">Refine Results</h3>
          </div>

          <div className="filter-group mb-8">
            <h4 className="filter-title">CATEGORIES</h4>
            {['Data Science', 'Engineering', 'AI', 'Design & UX', 'Marketing'].map(cat => (
              <label key={cat} className="checkbox-wrap">
                <input 
                  type="checkbox" 
                  checked={selectedCategories.includes(cat)} 
                  onChange={() => toggleCategory(cat)}
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>

          <div className="filter-group mb-8">
            <h4 className="filter-title">DIFFICULTY</h4>
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map(diff => (
              <div 
                key={diff}
                className={`difficulty-pill ${activeDifficulty === diff ? 'active' : ''}`}
                onClick={() => setActiveDifficulty(diff)}
              >
                {diff}
              </div>
            ))}
          </div>
        </aside>

        <div className="flex-1">
          <div className="mb-10 matches-stagger">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h1 className="page-title" style={{fontSize: '2.5rem', marginBottom: '0'}}>Welcome, {studentInfo ? studentInfo.name.split(' ')[0] : 'Student'}</h1>
                <p className="text-muted">Your personalized career acceleration path is ready.</p>
              </div>
              <div className="flex flex-col items-end">
                <span className={`badge-pill ${studentInfo?.cgpa > 8 ? 'bg-success' : 'bg-warning'}`} style={{padding: '0.5rem 1rem', borderRadius: '50px', color: 'white', fontWeight: '800', fontSize: '0.75rem'}}>
                  {studentInfo?.cgpa > 8 ? '✦ ELITE STANDING' : '✦ ACTION REQUIRED'}
                </span>
                <span className="text-xs text-muted mt-2 font-bold">CGPA: {studentInfo?.cgpa}</span>
              </div>
            </div>
          </div>

          <h2 className="journey-title matches-stagger">Your Guidance Journey</h2>
          
          <div className="guidance-timeline matches-stagger">
            {/* Step 1: Academic Profile */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="text-lg font-bold text-primary mb-2">Academic Foundation</h3>
                <p className="text-sm text-muted mb-4">Currently enrolled in <span className="text-accent font-bold">{studentInfo?.department}</span>. You have maintained a stable academic record.</p>
                <div className="flex gap-4">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex-1">
                    <div className="text-xs text-muted font-bold uppercase tracking-wider mb-1">Current CGPA</div>
                    <div className="text-xl font-extrabold text-primary">{studentInfo?.cgpa}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex-1">
                    <div className="text-xs text-muted font-bold uppercase tracking-wider mb-1">Batch Year</div>
                    <div className="text-xl font-extrabold text-primary">{studentInfo?.batch_year}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Administrative Guidance (If exists) */}
            {guidanceList.length > 0 && guidanceList.map((g, i) => (
              <div key={i} className="timeline-item">
                <div className={`timeline-marker ${g.priority.toLowerCase()}`}></div>
                <div className="timeline-content" style={{borderLeft: `4px solid ${g.priority === 'High' ? 'var(--color-danger)' : 'var(--color-warning)'}`}}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-primary">Counselor Intervention</h3>
                    <span className="text-xs font-black uppercase text-muted tracking-tighter">{new Date(g.generated_on).toLocaleDateString()}</span>
                  </div>
                  <div className="font-semibold text-sm text-slate-700 mb-1">Gap Identified: <span className="text-danger">{g.skill_gap}</span></div>
                  <p className="text-sm text-muted"><strong>Recommendation:</strong> {g.recommended}</p>
                </div>
              </div>
            ))}

            {/* Step 3: Course Roadmap */}
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="text-lg font-bold text-primary mb-2">Educational Roadmap</h3>
                <p className="text-sm text-muted mb-4">Based on your department and current gaps, we've prioritized these modules for your next semester.</p>
                
                <div className="matches-grid">
                  {filteredCourses.length > 0 ? filteredCourses.map((course, i) => (
                    <div key={course.course_id} className="match-card">
                      <div className="card-body">
                        <div className="flex justify-between items-start mb-1">
                          <div className="text-xs font-bold text-accent">{course.course_id}</div>
                          <div className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${course.difficulty === 'Beginner' ? 'text-green-600 border-green-200 bg-green-50' : course.difficulty === 'Intermediate' ? 'text-blue-600 border-blue-200 bg-blue-50' : 'text-purple-600 border-purple-200 bg-purple-50'}`}>
                            {course.difficulty}
                          </div>
                        </div>
                        <h4 className="font-bold text-primary mb-3 leading-tight">{course.course_name}</h4>
                        <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-50">
                          <span className="text-xs font-bold text-muted">{course.credits} Credits</span>
                          <button 
                            className={`text-sm font-bold ${enrolledIds.includes(course.course_id) ? 'text-success cursor-default' : 'text-accent hover:underline'}`}
                            onClick={() => handleEnroll(course.course_id)}
                          >
                            {enrolledIds.includes(course.course_id) ? 'Enrolled ✓' : 'Enroll →'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <p className="text-xs text-muted col-span-2 py-8 text-center italic">No courses match your active filters.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Final Step: Career Goal */}
            <div className="timeline-item">
              <div className="timeline-marker" style={{backgroundColor: 'var(--color-success)', borderColor: 'var(--color-success)'}}></div>
              <div className="timeline-content bg-slate-900 text-white border-none shadow-xl">
                <h3 className="text-lg font-bold mb-2">Primary Placement Goal</h3>
                <p className="text-sm text-slate-400">Complete the recommended modules to unlock elite tier placement opportunities in premium technology firms.</p>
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

export default StudentDashboard;
