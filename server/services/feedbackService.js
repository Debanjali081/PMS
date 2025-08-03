const feedbackDAO = require('../dao/feedbackDao');
const User = require('../models/User'); // required to resolve receiver by email

const createFeedback = async ({ sender, receiverEmail, message, rating }) => {
  const receiverUser = await User.findOne({ email: receiverEmail });

  if (!receiverUser) {
    throw new Error('Receiver not found');
  }

  if (sender === receiverUser._id.toString()) {
    throw new Error("You can't give feedback to yourself");
  }

  return await feedbackDAO.createFeedback({
    sender,
    receiver: receiverUser._id,
    message,
    rating,
  });
};

const getFeedbackForUser = async (receiverId) => {
  return await feedbackDAO.getFeedbackForUser(receiverId);
};

const getAllFeedbackWithFilter = async (minRating) => {
  return await feedbackDAO.getAllFeedbackWithFilter(minRating);
};

const getTopPerformers = async () => {
  return await feedbackDAO.getTopPerformers();
};

module.exports = {
  createFeedback,
  getFeedbackForUser,
  getAllFeedbackWithFilter,
  getTopPerformers,
};
