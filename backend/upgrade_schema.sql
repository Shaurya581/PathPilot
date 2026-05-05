-- 1. Add category and difficulty to COURSE table
ALTER TABLE COURSE 
ADD COLUMN category VARCHAR(50),
ADD COLUMN difficulty VARCHAR(20);

-- 2. Populate courses with categories and difficulty levels
UPDATE COURSE SET category = 'Engineering', difficulty = 'Beginner' WHERE course_id = 'CS101';
UPDATE COURSE SET category = 'Data Science', difficulty = 'Intermediate' WHERE course_id = 'CS201';
UPDATE COURSE SET category = 'AI', difficulty = 'Advanced' WHERE course_id = 'CS301';
UPDATE COURSE SET category = 'AI', difficulty = 'Advanced' WHERE course_id = 'CS302';
UPDATE COURSE SET category = 'Data Science', difficulty = 'Intermediate' WHERE course_id = 'CS303';
UPDATE COURSE SET category = 'Engineering', difficulty = 'Advanced' WHERE course_id = 'CYB301';
UPDATE COURSE SET category = 'Marketing', difficulty = 'Beginner' WHERE course_id = 'FIN201';
UPDATE COURSE SET category = 'Engineering', difficulty = 'Intermediate' WHERE course_id = 'IT201';
UPDATE COURSE SET category = 'Engineering', difficulty = 'Beginner' WHERE course_id = 'IT301';
UPDATE COURSE SET category = 'Marketing', difficulty = 'Intermediate' WHERE course_id = 'MKT201';
UPDATE COURSE SET category = 'Design & UX', difficulty = 'Intermediate' WHERE course_id = 'UX301';

-- 3. Make mark_id AUTO_INCREMENT to simplify enrollment
ALTER TABLE MARKS MODIFY COLUMN mark_id INT AUTO_INCREMENT;

-- Verify the changes
SELECT * FROM COURSE;
