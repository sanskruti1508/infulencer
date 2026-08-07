const { pool } = require('../config/db');

const getAllEvents = async () => {
  const [rows] = await pool.execute('SELECT * FROM events ORDER BY date ASC');
  return rows;
};

const getEventById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM events WHERE id = ?', [id]);
  return rows[0];
};

const createEvent = async ({ title, category, description, venue, date, time }) => {
  const [result] = await pool.execute(
    'INSERT INTO events (title, category, description, venue, date, time) VALUES (?, ?, ?, ?, ?, ?)',
    [title, category, description, venue, date, time]
  );
  return result.insertId;
};

const updateEvent = async (id, { title, category, description, venue, date, time }) => {
  await pool.execute(
    'UPDATE events SET title = ?, category = ?, description = ?, venue = ?, date = ?, time = ? WHERE id = ?',
    [title, category, description, venue, date, time, id]
  );
};

const deleteEvent = async (id) => {
  await pool.execute('DELETE FROM events WHERE id = ?', [id]);
};

module.exports = { getAllEvents, getEventById, createEvent, updateEvent, deleteEvent };
