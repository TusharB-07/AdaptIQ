const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  completedItems: [String],
  quizScores: [{
    itemId: String,
    score: Number
  }],
  lastAccessed: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Progress', ProgressSchema);
