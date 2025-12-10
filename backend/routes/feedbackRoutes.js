const express = require('express');
const router = express.Router();
const { submitFeedback, getAllFeedbacks } = require('../controllers/feedbackController');

// POST /submit - Submit new feedback
router.post('/submit', submitFeedback);

// GET /feedbacks - Get all feedbacks
router.get('/feedbacks', getAllFeedbacks);

module.exports = router;
