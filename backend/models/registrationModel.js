const { pool } = require('../config/db');

const registerForEvent = async ({ userId, eventId }) => {
  const [result] = await pool.execute(
    'INSERT INTO registrations (user_id, event_id) VALUES (?, ?)',
    [userId, eventId]
  );
  return result.insertId;
};

const getUserRegistrations = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT r.id, r.user_id, r.event_id, e.title, e.category, e.description, e.venue, e.date, e.time
     FROM registrations r
     JOIN events e ON r.event_id = e.id
     WHERE r.user_id = ?
     ORDER BY e.date ASC`,
    [userId]
  );
  return rows;
};

const getEventRegistrations = async (eventId) => {
  const [rows] = await pool.execute(
    `SELECT r.id, u.name, u.email
     FROM registrations r
     JOIN users u ON r.user_id = u.id
     WHERE r.event_id = ?`,
    [eventId]
  );
  return rows;
};

const isUserRegistered = async (userId, eventId) => {
  const [rows] = await pool.execute(
    'SELECT * FROM registrations WHERE user_id = ? AND event_id = ?',
    [userId, eventId]
  );
  return rows[0];
};

module.exports = { registerForEvent, getUserRegistrations, getEventRegistrations, isUserRegistered };
