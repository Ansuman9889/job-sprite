const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/search', authMiddleware, jobController.searchAllJobs);
router.get('/:platform', authMiddleware, jobController.getJobs);

module.exports = router;
