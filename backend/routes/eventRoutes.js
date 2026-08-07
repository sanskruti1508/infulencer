const express = require('express');
const { listEvents, getEvent, addEvent, editEvent, removeEvent, eventRegistrations } = require('../controllers/eventController');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', listEvents);
router.get('/:id', getEvent);
router.post('/', authenticateToken, authorizeRoles('admin'), addEvent);
router.put('/:id', authenticateToken, authorizeRoles('admin'), editEvent);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), removeEvent);
router.get('/:id/registrations', authenticateToken, authorizeRoles('admin'), eventRegistrations);

module.exports = router;
