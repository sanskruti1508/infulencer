CREATE DATABASE IF NOT EXISTS college_event_db;
USE college_event_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','admin') DEFAULT 'student'
);

CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  venue VARCHAR(150) NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL
);

CREATE TABLE IF NOT EXISTS registrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
  UNIQUE KEY unique_registration (user_id, event_id)
);

INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@svpcet.edu', '$2b$10$F1PAi5lBqz2i4Zk3B0l5XeVB6mK2K0I9q5vRjhID2Y1f0l1zQF4J6', 'admin'),
('Student One', 'student1@svpcet.edu', '$2b$10$F1PAi5lBqz2i4Zk3B0l5XeVB6mK2K0I9q5vRjhID2Y1f0l1zQF4J6', 'student');

INSERT INTO events (title, category, description, venue, date, time) VALUES
('Insight 2026', 'Technical', 'A flagship annual technical symposium featuring expert talks and innovations.', 'Main Auditorium', '2026-09-15', '10:00:00'),
('TechFest', 'Technical', 'A multi-day technology festival with coding contests and demos.', 'Tech Block', '2026-10-05', '09:30:00'),
('24-Hour Hackathon', 'Coding', 'Collaborate with peers to build impactful solutions in a marathon coding challenge.', 'Innovation Lab', '2026-10-12', '08:00:00'),
('AI Workshop', 'Workshop', 'Hands-on workshop on machine learning models and practical AI implementations.', 'Computer Lab 1', '2026-10-20', '11:00:00'),
('Cloud Computing Workshop', 'Workshop', 'Learn cloud deployment, containerization, and scalable architecture.', 'Cloud Lab', '2026-10-25', '14:00:00'),
('Cyber Security Bootcamp', 'Workshop', 'A practical bootcamp covering ethical hacking and defense techniques.', 'Security Lab', '2026-11-01', '10:30:00'),
('Web Development Workshop', 'Workshop', 'Build responsive modern web apps using React and Node.js.', 'Web Lab', '2026-11-08', '13:00:00'),
('Code Sprint', 'Coding', 'Fast-paced coding competition for aspiring software developers.', 'Seminar Hall', '2026-11-15', '09:00:00'),
('Project Expo', 'Exhibition', 'Showcase final year projects and innovative technical solutions.', 'Exhibition Hall', '2026-11-20', '12:00:00'),
('Placement Training', 'Career', 'Prepare for placements with aptitude, interview, and communication sessions.', 'Placement Cell', '2026-11-28', '10:00:00'),
('Cultural Night', 'Cultural', 'A vibrant celebration of performances, music, and dance.', 'Open Air Theatre', '2026-12-02', '18:30:00'),
('Sports Meet', 'Sports', 'Inter-department sports events and competitions for all students.', 'Sports Ground', '2026-12-10', '08:30:00');

INSERT INTO registrations (user_id, event_id) VALUES
(2, 1),
(2, 3);
