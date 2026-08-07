const express = require('express');
const { createRegistration, listUserRegistrations } = require('../controllers/registrationController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateToken, createRegistration);
router.get('/:userId', authenticateToken, listUserRegistrations);

module.exports = router;
