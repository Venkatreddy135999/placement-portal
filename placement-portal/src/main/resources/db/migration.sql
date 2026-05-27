-- backend/src/main/resources/db/migration.sql
-- Create Database
CREATE DATABASE IF NOT EXISTS placement_portal;
USE placement_portal;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('STUDENT', 'RECRUITER', 'ADMIN') NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- Roles Table
CREATE TABLE IF NOT EXISTS roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT
);

-- Students Table
CREATE TABLE IF NOT EXISTS students (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNIQUE,
    student_id VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    date_of_birth DATE,
    gender ENUM('MALE', 'FEMALE', 'OTHER'),
    department VARCHAR(100),
    batch_year INT,
    current_semester INT,
    cgpa DECIMAL(3,2),
    phone VARCHAR(15),
    address TEXT,
    resume_url VARCHAR(500),
    resume_parsed_data JSON,
    ai_resume_score INT,
    skills JSON,
    certifications JSON,
    projects JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_student_id (student_id),
    INDEX idx_department (department),
    INDEX idx_cgpa (cgpa),
    INDEX idx_batch_year (batch_year)
);

-- Companies Table
CREATE TABLE IF NOT EXISTS companies (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE NOT NULL,
    logo_url VARCHAR(500),
    website VARCHAR(200),
    industry VARCHAR(100),
    headquarters VARCHAR(200),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Recruiters Table
CREATE TABLE IF NOT EXISTS recruiters (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT UNIQUE,
    company_id BIGINT,
    full_name VARCHAR(100),
    designation VARCHAR(100),
    phone VARCHAR(15),
    department VARCHAR(100),
    is_verified BOOLEAN DEFAULT FALSE,
    verified_by BIGINT,
    verified_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (company_id) REFERENCES companies(id),
    INDEX idx_company (company_id)
);

-- Jobs Table
CREATE TABLE IF NOT EXISTS jobs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    company_id BIGINT,
    recruiter_id BIGINT,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    requirements JSON,
    skills_required JSON,
    min_cgpa DECIMAL(3,2),
    eligible_departments JSON,
    eligible_batches JSON,
    location VARCHAR(200),
    salary_range_min DECIMAL(10,2),
    salary_range_max DECIMAL(10,2),
    job_type ENUM('FULL_TIME', 'PART_TIME', 'INTERNSHIP', 'CONTRACT'),
    work_mode ENUM('WORK_FROM_HOME', 'WORK_FROM_OFFICE', 'HYBRID'),
    application_deadline DATE,
    openings INT,
    status ENUM('OPEN', 'CLOSED', 'DRAFT') DEFAULT 'DRAFT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id),
    FOREIGN KEY (recruiter_id) REFERENCES recruiters(id),
    INDEX idx_status (status),
    INDEX idx_deadline (application_deadline)
);

-- Applications Table
CREATE TABLE IF NOT EXISTS applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    job_id BIGINT,
    student_id BIGINT,
    applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('PENDING', 'SHORTLISTED', 'REJECTED', 'INTERVIEW_SCHEDULED', 'SELECTED', 'OFFER_LETTER_SENT', 'JOINED') DEFAULT 'PENDING',
    resume_used VARCHAR(500),
    ats_score INT,
    ai_ranking_score DECIMAL(5,2),
    recruiter_remarks TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    UNIQUE KEY unique_application (job_id, student_id),
    INDEX idx_status (status),
    INDEX idx_student_app (student_id),
    INDEX idx_job_app (job_id)
);

-- Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT,
    title VARCHAR(200),
    message TEXT,
    type ENUM('INFO', 'SUCCESS', 'WARNING', 'ERROR'),
    is_read BOOLEAN DEFAULT FALSE,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_read (user_id, is_read),
    INDEX idx_created (created_at)
);

-- Insert Initial Data
INSERT INTO roles (name, description) VALUES 
('ROLE_STUDENT', 'Student role with placement access'),
('ROLE_RECRUITER', 'Recruiter role for companies'),
('ROLE_ADMIN', 'Administrator role for platform management');

-- Insert Admin User (password: admin123)
INSERT INTO users (email, password_hash, role, is_active) VALUES 
('admin@placement.com', '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG', 'ADMIN', TRUE);