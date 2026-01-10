const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/generate-resume', authMiddleware, resumeController.generateResume);

module.exports = router;
