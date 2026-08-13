CREATE DATABASE jobboard_za;
USE jobboard_za;

CREATE TABLE jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO jobs (title, company, location, description) VALUES
('Junior Web Developer', 'Tech Innovations Inc.', 'Johannesburg, SA', 'We are looking for a junior web developer with experience in Vue.js and Node.js. Must have strong fundamentals in JavaScript and CSS.'),
('Senior Backend Engineer', 'DataFlow Solutions', 'Cape Town, SA', 'Experienced backend engineer needed for designing and implementing scalable APIs. Experience with MySQL and microservices is essential.'),
('Full-Stack Developer', 'Creative Digital Agency', 'Pretoria, SA', 'Join our creative team as a full-stack developer. Experience with Vue.js, Express, and MySQL required. Portfolio submission mandatory.'),
('Frontend Developer', 'Mobile First Studios', 'Durban, SA', 'Frontend specialist needed to build responsive and accessible user interfaces. Strong Vue.js and Vite experience required.'),
('Database Administrator', 'Enterprise Systems Ltd', 'Johannesburg, SA', 'Manage and optimize MySQL databases for high-performance applications. 3+ years of DBA experience required.');