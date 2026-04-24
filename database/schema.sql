-- SAHO Foundation Admin Portal - Database Schema
-- PostgreSQL

-- Drop tables if exist (for clean setup)
DROP TABLE IF EXISTS student CASCADE;
DROP TABLE IF EXISTS sponsor_volunteer CASCADE;
DROP TABLE IF EXISTS village CASCADE;
DROP TABLE IF EXISTS mandal CASCADE;
DROP TABLE IF EXISTS district CASCADE;
DROP TABLE IF EXISTS state CASCADE;
DROP TABLE IF EXISTS admin_user CASCADE;

-- Create Admin User table
CREATE TABLE admin_user (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ADMIN',
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123 - BCrypt encoded)
INSERT INTO admin_user (username, password, role) VALUES
('admin', '$2a$10$CXp47PYZBZELw5CJzcSZM.CmP3T0RKN4o56My9fFX9nWeYpiBRPY6', 'ADMIN')
ON CONFLICT (username) DO UPDATE SET password = EXCLUDED.password;

-- Create State table
CREATE TABLE state (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create District table
CREATE TABLE district (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    state_id BIGINT NOT NULL REFERENCES state(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Mandal table
CREATE TABLE mandal (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    district_id BIGINT NOT NULL REFERENCES district(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Village table
CREATE TABLE village (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    mandal_id BIGINT NOT NULL REFERENCES mandal(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Sponsor/Volunteer table
CREATE TABLE sponsor_volunteer (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    role VARCHAR(20) NOT NULL,
    email VARCHAR(200),
    location VARCHAR(200),
    donated_amount DECIMAL(12,2) DEFAULT 0,
    members_sponsored INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Student table
CREATE TABLE student (
    id BIGSERIAL PRIMARY KEY,
    saho_id VARCHAR(50) UNIQUE,
    password VARCHAR(255),
    name VARCHAR(200) NOT NULL,
    gender VARCHAR(10) NOT NULL,
    age INTEGER,
    date_of_birth DATE,
    student_class VARCHAR(20),
    aadhaar VARCHAR(12) UNIQUE,
    phone_number VARCHAR(15),
    orphan_status VARCHAR(20) NOT NULL,
    guardian_name VARCHAR(200),
    who_died VARCHAR(200),
    caste VARCHAR(50),
    photo_url VARCHAR(500),
    village_id BIGINT REFERENCES village(id),
    sponsor_id BIGINT REFERENCES sponsor_volunteer(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Student-Sponsor Message table
CREATE TABLE student_sponsor_message (
    id BIGSERIAL PRIMARY KEY,
    student_id BIGINT NOT NULL REFERENCES student(id) ON DELETE CASCADE,
    sponsor_id BIGINT NOT NULL REFERENCES sponsor_volunteer(id) ON DELETE CASCADE,
    subject VARCHAR(500) NOT NULL,
    message TEXT NOT NULL,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'SENT'
);

-- Create indexes for better query performance
CREATE INDEX idx_district_state ON district(state_id);
CREATE INDEX idx_mandal_district ON mandal(district_id);
CREATE INDEX idx_village_mandal ON village(mandal_id);
CREATE INDEX idx_student_village ON student(village_id);
CREATE INDEX idx_student_sponsor ON student(sponsor_id);
CREATE INDEX idx_student_orphan_status ON student(orphan_status);
CREATE INDEX idx_sponsor_status ON sponsor_volunteer(status);
CREATE INDEX idx_message_student ON student_sponsor_message(student_id);
CREATE INDEX idx_message_sponsor ON student_sponsor_message(sponsor_id);

-- Insert sample data

-- States
INSERT INTO state (name) VALUES
('Andhra Pradesh'),
('Telangana'),
('Karnataka'),
('Tamil Nadu'),
('Maharashtra');

-- Districts for Andhra Pradesh
INSERT INTO district (name, state_id) VALUES
('Anantapur', 1),
('Chittoor', 1),
('East Godavari', 1),
('Guntur', 1),
('Krishna', 1),
('Kurnool', 1),
('Prakasam', 1),
('Srikakulam', 1),
('Visakhapatnam', 1),
('Vizianagaram', 1),
('West Godavari', 1);

-- Districts for Telangana
INSERT INTO district (name, state_id) VALUES
('Adilabad', 2),
('B. Kothakota', 2),
('Hyderabad', 2),
('Karimnagar', 2),
('Khammam', 2),
('Mahbubnagar', 2),
('Medak', 2),
('Nalgonda', 2),
('Nizamabad', 2),
('Warangal', 2);

-- Mandals for Anantapur district
INSERT INTO mandal (name, district_id) VALUES
('Anantapur', 1),
('Dharmavaram', 1),
('Guntakal', 1),
('Hindupur', 1),
('Kadiri', 1),
('Puttaparthi', 1),
('Tadpatri', 1),
('Madakasira', 1),
('Rayadurg', 1),
('Kalyandurg', 1);

-- Mandals for East Godavari district
INSERT INTO mandal (name, district_id) VALUES
('Rajahmahendravaram', 3),
('Kakinada', 3),
('Amalapadu', 3),
('Prathipadu', 3),
('Yeleswaram', 3),
('Mandapeta', 3),
('Rampachodavaram', 3),
('Gokavaram', 3);

-- Mandals for Hyderabad district
INSERT INTO mandal (name, district_id) VALUES
('Hyderabad', 3),
('Secunderabad', 3),
('Charminar', 3),
('Golconda', 3),
('Musheerabad', 3),
('Koti', 3);

-- Villages for Anantapur mandal
INSERT INTO village (name, mandal_id) VALUES
('Anantapur Town', 1),
('Subash Nagar', 1),
('Gandhi Nagar', 1),
('Nehru Nagar', 1),
('Kamala Nagar', 1);

-- Villages for Dharmavaram mandal
INSERT INTO village (name, mandal_id) VALUES
('Dharmavaram Town', 2),
('Gopavaram', 2),
('Chigateri', 2),
('B. Kothakota', 2);

-- Villages for Hindupur mandal
INSERT INTO village (name, mandal_id) VALUES
('Hindupur Town', 4),
('Bukuru', 4),
('Lakshmi Nagar', 4);

-- Villages for Rajahmahendravaram mandal
INSERT INTO village (name, mandal_id) VALUES
('Rajahmundry Town', 10),
('Katheru', 10),
('Morampudi', 10),
('Kaldubadi', 10);

-- Villages for Hyderabad mandal
INSERT INTO village (name, mandal_id) VALUES
('Hyderabad City', 7),
('Afzalgunj', 7),
('Tilak Nagar', 7),
('Nimboli Add', 7);

-- Insert sample Sponsors/Volunteers (add email column separately)
INSERT INTO sponsor_volunteer (name, role, email, location, donated_amount, members_sponsored, status) VALUES
('Rajesh Kumar', 'SPONSOR', 'rajesh.kumar@gmail.com', 'Hyderabad, Telangana', 150000.00, 5, 'ACTIVE'),
('Priya Sharma', 'SPONSOR', 'priya.sharma@gmail.com', 'Bangalore, Karnataka', 200000.00, 8, 'ACTIVE'),
('Anil Reddy', 'VOLUNTEER', 'anil.reddy@gmail.com', 'Anantapur, AP', 50000.00, 3, 'ACTIVE'),
('Sunita Verma', 'SPONSOR', 'sunita.verma@gmail.com', 'Chennai, Tamil Nadu', 100000.00, 4, 'ACTIVE'),
('Mohammed Arif', 'VOLUNTEER', 'arif.mohammed@gmail.com', 'Mumbai, Maharashtra', 75000.00, 2, 'ACTIVE'),
('Lakshmi Devi', 'SPONSOR', 'lakshmi.devi@gmail.com', 'Vijayawada, AP', 250000.00, 10, 'ACTIVE'),
('Ravi Chandra', 'SPONSOR', 'ravi.chandra@gmail.com', 'Visakhapatnam, AP', 180000.00, 6, 'ACTIVE'),
('Geeta Patel', 'VOLUNTEER', 'geeta.patel@gmail.com', 'Pune, Maharashtra', 0.00, 0, 'INACTIVE'),
('Arun Joshi', 'SPONSOR', 'arun.joshi@gmail.com', 'Delhi', 300000.00, 12, 'ACTIVE'),
('Meena Singh', 'VOLUNTEER', 'meena.singh@gmail.com', 'Kolkata, West Bengal', 0.00, 0, 'ACTIVE');

-- Insert sample Students (password: student123 - BCrypt encoded)
INSERT INTO student (saho_id, password, name, gender, age, date_of_birth, student_class, aadhaar, phone_number, orphan_status, guardian_name, who_died, caste, village_id, sponsor_id) VALUES
('SAHO-001', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Vamsi Krishna', 'Male', 10, '2016-03-15', '5th Class', '123456789012', '9876543210', 'ORPHAN', 'Rama Rao', 'Father', 'BC', 1, 1),
('SAHO-002', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Lakshmi Prasanna', 'Female', 8, '2018-07-22', '3rd Class', '123456789013', '9876543211', 'SEMI_ORPHAN', 'Sujatha', 'Father', 'SC', 2, 2),
('SAHO-003', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Suresh Kumar', 'Male', 12, '2014-11-08', '7th Class', '123456789014', '9876543212', 'NON_ORPHAN', 'Venkat Rao', NULL, 'OC', 3, 1),
('SAHO-004', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Anjali Devi', 'Female', 14, '2012-05-30', '9th Class', '123456789015', '9876543213', 'ORPHAN', 'Grandfather', 'Both Parents', 'BC', 4, 3),
('SAHO-005', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Ravi Teja', 'Male', 9, '2017-02-14', '4th Class', '123456789016', '9876543214', 'SEMI_ORPHAN', 'Mother', 'Father', 'SC', 5, 2),
('SAHO-006', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Kavitha Sri', 'Female', 11, '2015-09-18', '6th Class', '123456789017', '9876543215', 'NON_ORPHAN', 'Father', NULL, 'ST', 6, NULL),
('SAHO-007', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Prasad Reddy', 'Male', 13, '2013-12-25', '8th Class', '123456789018', '9876543216', 'ORPHAN', 'Aunt', 'Father', 'OC', 7, 4),
('SAHO-008', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Sneha Kumari', 'Female', 7, '2019-04-10', '2nd Class', '123456789019', '9876543217', 'SEMI_ORPHAN', 'Father', 'Mother', 'BC', 8, 5),
('SAHO-009', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Kiran Kumar', 'Male', 15, '2011-08-05', '10th Class', '123456789020', '9876543218', 'NON_ORPHAN', 'Father', NULL, 'SC', 9, NULL),
('SAHO-010', '$2a$10$Flvj8pR0VJQGoA9GoV2W1epNquUFwhmimUTR2CRzXzaSauuLrcPoW', 'Madhuri Latha', 'Female', 6, '2020-01-20', '1st Class', '123456789021', '9876543219', 'ORPHAN', 'Grandmother', 'Both Parents', 'BC', 10, 6);
