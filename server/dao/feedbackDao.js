const Feedback = require('../models/Feedback');

const createFeedback = async (data) => {
  const feedback = new Feedback(data);
  return await feedback.save();
};

const getFeedbackForUser = async (receiverId) => {
  return await Feedback.find({ receiver: receiverId })
    .populate('sender', 'name email')
    .sort({ createdAt: -1 });
};

const getAllFeedbackWithFilter = async (minRating) => {
  const filter = {};
  if (minRating) filter.rating = { $gte: minRating };

  return await Feedback.find(filter)
    .populate('sender', 'name')
    .populate('receiver', 'name')
    .sort({ createdAt: -1 });
};

const getTopPerformers = async () => {
  return await Feedback.aggregate([
    {
      $group: {
        _id: '$receiver',
        avgRating: { $avg: '$rating' },
        total: { $sum: 1 },
      },
    },
    {
      $match: {
        avgRating: { $gte: 1 }, // lower for test
        total: { $gte: 1 },     // just 1 feedback needed
      },
    },
    {
      $sort: { avgRating: -1 },
    },
    {
      $limit: 3,
    },
  ]);
};


module.exports = {
  createFeedback,
  getFeedbackForUser,
  getAllFeedbackWithFilter,
  getTopPerformers,
};
