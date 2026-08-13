# JobBoard ZA

## Description

JobBoard ZA is a full-stack job application platform where employers can post job openings and view current listings. It provides full CRUD operations for managing job entries.

## Tech Stack

- Node.js: JavaScript runtime environment for backend execution.
- Express: Framework for building RESTful API routes.
- MySQL: Database engine running on port 3307.
- Vue 3: Frontend SPA framework.
- Vite: Frontend build tool and local server.
- Axios: Client HTTP library for network API calls.
- mysql2: Node.js library for MySQL query interaction.
- cors: Express middleware enabling Cross-Origin Resource Sharing.
- dotenv: Module for loading system configurations from .env files.

## Prerequisites

- Node.js and npm installed.
- XAMPP with MySQL running on port 3307.

## Environment Variables

Backend (`backend/.env`):
DB_HOST=localhost
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=jobboard_za
PORT=5000

Frontend (`frontend/.env`):
VITE_API_URL=http://localhost:5000

## Database Setup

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
