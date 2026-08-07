const { registerForEvent, getUserRegistrations, isUserRegistered } = require('../models/registrationModel');
const { getEventById } = require('../models/eventModel');

const createRegistration = async (req, res) => {
  try {
    const { eventId } = req.body;
    const userId = req.user.id;

    if (!eventId) {
      return res.status(400).json({ message: 'Event ID is required' });
    }

    const event = await getEventById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const existingRegistration = await isUserRegistered(userId, eventId);
    if (existingRegistration) {
      return res.status(409).json({ message: 'You are already registered for this event' });
    }

    const registeredId = await registerForEvent({ userId, eventId });
    res.status(201).json({ id: registeredId, message: 'Registration successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating registration' });
  }
};

const listUserRegistrations = async (req, res) => {
  try {
    const registrations = await getUserRegistrations(req.params.userId);
    res.json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching registrations' });
  }
};

module.exports = { createRegistration, listUserRegistrations };
