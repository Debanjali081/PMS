const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  message: {
    type: String,
    required: true,
    maxlength: 1000,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Indexes for performance (especially useful in admin queries)
feedbackSchema.index({ receiver: 1 });
feedbackSchema.index({ rating: -1 });

module.exports = mongoose.model('Feedback', feedbackSchema);
