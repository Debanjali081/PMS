const feedbackService = require('../services/feedbackService');

// POST /api/feedback
exports.createFeedback = async (req, res) => {
  try {
    const { receiverEmail, message, rating } = req.body;
    const sender = req.user.id; // From auth middleware

    const feedback = await feedbackService.createFeedback({
      sender,
      receiverEmail,
      message,
      rating,
    });

    res.status(201).json({ message: 'Feedback submitted', feedback });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// GET /api/feedback/:receiverId
exports.getFeedbackForUser = async (req, res) => {
  try {
    const { receiverId } = req.params;
    const feedback = await feedbackService.getFeedbackForUser(receiverId);
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/feedback?minRating=4
exports.getAllFeedbackWithFilter = async (req, res) => {
  try {
    const { minRating } = req.query;
    const feedback = await feedbackService.getAllFeedbackWithFilter(Number(minRating));
    res.status(200).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/feedback/top-performers
exports.getTopPerformers = async (req, res) => {
  try {
    const data = await feedbackService.getTopPerformers();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
