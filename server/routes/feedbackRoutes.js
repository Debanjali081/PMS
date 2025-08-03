const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Anyone (admin or employee) can post feedback or fetch for a user
router.post('/', protect, feedbackController.createFeedback);
router.get('/:receiverId', protect, feedbackController.getFeedbackForUser);

// Only admin can fetch all feedback and top performers
router.get('/', protect, isAdmin, feedbackController.getAllFeedbackWithFilter);
router.get('/top-performers/all', protect, isAdmin, feedbackController.getTopPerformers);

module.exports = router;
