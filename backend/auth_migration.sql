-- PathPilot DBMS: Centralized Authentication Table
-- Run this in your MySQL console once you've connected to SkillBridge

-- 1. Create the dedicated USER_LOGIN table
CREATE TABLE IF NOT EXISTS USER_LOGIN (
    login_id   INT AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(100) UNIQUE NOT NULL,
    password   VARCHAR(100) NOT NULL,
    role       ENUM('admin', 'student') NOT NULL,
    student_id INTEGER(6), -- Only for student roles
    CONSTRAINT fk_login_student FOREIGN KEY (student_id) REFERENCES STUDENT(student_id)
);

-- 2. Insert Admin Credentials
INSERT INTO USER_LOGIN (email, password, role) 
VALUES ('admin@pathpilot.com', 'admin123', 'admin')
ON DUPLICATE KEY UPDATE password='admin123';

-- 3. Insert Student Credentials (using existing Liam O'Connor ID 101)
-- Make sure student with ID 101 exists in STUDENT table before running this.
INSERT INTO USER_LOGIN (email, password, role, student_id)
VALUES ('liam.oconnor@example.com', '101', 'student', 101)
ON DUPLICATE KEY UPDATE password='101';

-- Verify the entries
SELECT * FROM USER_LOGIN;
