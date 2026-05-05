import express from 'express';
import cors from 'cors';
import mysql2 from 'mysql2/promise';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Using a Connection Pool for robustness and to prevent timeouts
const pool = mysql2.createPool({
    host: "localhost",
    user: "root",
    password: "S#aurya19",
    database: "SkillBridge",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log("MySQL Pool created successfully");

app.get('/students', async (req, res) => {
    try {
        const [rows] = await pool.execute('select * from student');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/addstudents', async (req, res) => {
    const { student_id, name, email, department, batch_year, cgpa, gender } = req.body;
    try {
        const query = `
            INSERT INTO STUDENT (student_id, name, email, department, batch_year, cgpa, gender)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        await pool.execute(query, [student_id, name, email, department, batch_year, cgpa, gender]);
        res.status(201).json({ message: 'Student created successfully', id: student_id });
    } catch (error) {
        console.error('Error inserting student:', error);
        res.status(500).json({ error: 'Failed to create student' });
    }
});

app.get('/courses', async (req, res) => { 
    try { 
        const [rows] = await pool.execute('select * from COURSE'); 
        res.json(rows); 
    } catch (e) { res.status(500).json({ error: e.message }); } 
});

app.post('/courses', async (req, res) => {
    try { 
        await pool.execute('INSERT INTO COURSE (course_id, course_name, credits, semester) VALUES (?, ?, ?, ?)', [req.body.course_id, req.body.course_name, req.body.credits, req.body.semester]); 
        res.status(201).json({ message: 'Course created' }); 
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/companies', async (req, res) => { 
    try { 
        const [rows] = await pool.execute('select * from COMPANY'); 
        res.json(rows); 
    } catch (e) { res.status(500).json({ error: e.message }); } 
});

app.post('/companies', async (req, res) => {
    try { 
        await pool.execute('INSERT INTO COMPANY (company_id, company_name, sector, min_cgpa, location) VALUES (?, ?, ?, ?, ?)', [req.body.company_id, req.body.company_name, req.body.sector, req.body.min_cgpa, req.body.location]); 
        res.status(201).json({ message: 'Company created' }); 
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/placements', async (req, res) => { 
    try { 
        const [rows] = await pool.execute('select * from PLACEMENT'); 
        res.json(rows); 
    } catch (e) { res.status(500).json({ error: e.message }); } 
});

app.post('/placements', async (req, res) => {
    try { 
        await pool.execute('INSERT INTO PLACEMENT (placement_id, student_id, company_id, offer_date, package_lpa, role, status) VALUES (?, ?, ?, ?, ?, ?, ?)', [req.body.placement_id, req.body.student_id, req.body.company_id, req.body.offer_date, req.body.package_lpa, req.body.role, req.body.status]); 
        res.status(201).json({ message: 'Placement created' }); 
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/marks', async (req, res) => { 
    try { 
        const [rows] = await pool.execute('select * from MARKS'); 
        res.json(rows); 
    } catch (e) { res.status(500).json({ error: e.message }); } 
});

app.post('/marks', async (req, res) => {
    try { 
        await pool.execute('INSERT INTO MARKS (mark_id, student_id, course_id, score, grade, semester) VALUES (?, ?, ?, ?, ?, ?)', [req.body.mark_id, req.body.student_id, req.body.course_id, req.body.score, req.body.grade, req.body.semester]); 
        res.status(201).json({ message: 'Mark created' }); 
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/skill-tests', async (req, res) => { 
    try { 
        const [rows] = await pool.execute('select * from SKILL_TEST'); 
        res.json(rows); 
    } catch (e) { res.status(500).json({ error: e.message }); } 
});

app.post('/skill-tests', async (req, res) => {
    try { 
        await pool.execute('INSERT INTO SKILL_TEST (test_id, student_id, test_type, score, test_date) VALUES (?, ?, ?, ?, ?)', [req.body.test_id, req.body.student_id, req.body.test_type, req.body.score, req.body.test_date]); 
        res.status(201).json({ message: 'Test created' }); 
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/guidance', async (req, res) => { 
    try { 
        const [rows] = await pool.execute('select * from GUIDANCE'); 
        res.json(rows); 
    } catch (e) { res.status(500).json({ error: e.message }); } 
});

app.post('/guidance', async (req, res) => {
    try { 
        await pool.execute('INSERT INTO GUIDANCE (guidance_id, student_id, skill_gap, recommended, generated_on, priority) VALUES (?, ?, ?, ?, ?, ?)', [req.body.guidance_id, req.body.student_id, req.body.skill_gap, req.body.recommended, req.body.generated_on, req.body.priority]); 
        res.status(201).json({ message: 'Guidance created' }); 
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const [loginRows] = await pool.execute('SELECT * FROM USER_LOGIN WHERE email = ? AND password = ?', [email, password]);
        
        if (loginRows.length === 0) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const userAuth = loginRows[0];

        if (userAuth.role === 'admin') {
            return res.json({ 
                role: 'admin', 
                user: { name: 'PathPilot Admin', email: userAuth.email } 
            });
        }

        if (userAuth.role === 'student') {
            const [studentRows] = await pool.execute('SELECT * FROM STUDENT WHERE student_id = ?', [userAuth.student_id]);
            if (studentRows.length > 0) {
                return res.json({ 
                    role: 'student', 
                    user: studentRows[0] 
                });
            }
        }

        res.status(401).json({ error: 'Auth record found but no profile exists' });
    } catch (e) { 
        console.error('Login error:', e);
        res.status(500).json({ error: 'Database error during authentication' }); 
    }
});

app.post('/enroll', async (req, res) => {
    const { student_id, course_id } = req.body;
    try {
        // Now leveraging MARKS table with AUTO_INCREMENT mark_id
        await pool.execute(
            'INSERT INTO MARKS (student_id, course_id, semester) VALUES (?, ?, ?)',
            [student_id, course_id, 1]
        );
        res.status(201).json({ message: 'Enrolled successfully' });
    } catch (e) {
        console.error('Enrollment error:', e);
        res.status(500).json({ error: 'Enrollment failed. Already enrolled or invalid student/course.' });
    }
});

app.get('/recommendations/:student_id', async (req, res) => {
    const sid = parseInt(req.params.student_id);
    try {
        const [studentRes] = await pool.execute('SELECT * FROM STUDENT WHERE student_id = ?', [sid]);
        if (!studentRes.length) return res.status(404).json({ error: 'Student not found' });
        const student = studentRes[0];
        
        const [guidanceRows] = await pool.execute('SELECT * FROM GUIDANCE WHERE student_id = ? ORDER BY generated_on DESC', [sid]);
        const [allCourses] = await pool.execute('SELECT * FROM COURSE');
        const [enrolledRows] = await pool.execute('SELECT course_id FROM MARKS WHERE student_id = ?', [sid]);
        
        const enrolledIds = enrolledRows.map(r => r.course_id);
        
        // Intelligent Recommendation Filter based on department and academic standing
        let recommendedCourses = allCourses.filter(c => !enrolledIds.includes(c.course_id));

        // Refine by category if available
        if (student.department === 'Computer Science' || student.department.includes('Engineering')) {
            recommendedCourses = recommendedCourses.filter(c => c.category === 'Engineering' || c.category === 'AI');
        } else if (student.department.includes('Data')) {
            recommendedCourses = recommendedCourses.filter(c => c.category === 'Data Science' || c.category === 'AI');
        } else if (student.department.includes('Finance') || student.department.includes('Marketing')) {
            recommendedCourses = recommendedCourses.filter(c => c.category === 'Marketing');
        }

        // Add foundations for lower CGPA
        if (student.cgpa < 6.5) {
            const foundations = allCourses.filter(c => c.course_id === 'CS101' || c.course_id === 'IT201');
            recommendedCourses = [...foundations, ...recommendedCourses];
        }

        // Deduplicate and prioritize
        const uniqueRecs = [...new Map(recommendedCourses.map(c => [c.course_id, c])).values()].slice(0, 8);

        res.json({ 
            courses: uniqueRecs, 
            guidance: guidanceRows, 
            student,
            enrolledIds
        });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/', (req, res) => {
    res.send('PathPilot Backend Hub is online and ready.');
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
