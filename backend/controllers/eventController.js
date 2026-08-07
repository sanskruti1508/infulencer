const {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent
} = require('../models/eventModel');
const { getEventRegistrations } = require('../models/registrationModel');

const listEvents = async (req, res) => {
  try {
    const events = await getAllEvents();
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching events' });
  }
};

const getEvent = async (req, res) => {
  try {
    const event = await getEventById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching event' });
  }
};

const addEvent = async (req, res) => {
  try {
    const { title, category, description, venue, date, time } = req.body;
    if (!title || !category || !description || !venue || !date || !time) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const id = await createEvent({ title, category, description, venue, date, time });
    res.status(201).json({ id, message: 'Event created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating event' });
  }
};

const editEvent = async (req, res) => {
  try {
    const existingEvent = await getEventById(req.params.id);
    if (!existingEvent) {
      return res.status(404).json({ message: 'Event not found' });
    }

    await updateEvent(req.params.id, req.body);
    res.json({ message: 'Event updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating event' });
  }
};

const removeEvent = async (req, res) => {
  try {
    const existingEvent = await getEventById(req.params.id);
    if (!existingEvent) {
      return res.status(404).json({ message: 'Event not found' });
    }

    await deleteEvent(req.params.id);
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error deleting event' });
  }
};

const eventRegistrations = async (req, res) => {
  try {
    const registrations = await getEventRegistrations(req.params.id);
    res.json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching registrations' });
  }
};

module.exports = { listEvents, getEvent, addEvent, editEvent, removeEvent, eventRegistrations };
