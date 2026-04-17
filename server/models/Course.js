const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  educator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  content: [{
    title: String,
    type: { type: String, enum: ['video', 'text', 'quiz'] },
    data: String
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', CourseSchema);
