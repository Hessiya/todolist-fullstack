const mongoose = require('mongoose');

// Define Task Schema
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: false
  },
  status: {
    type: String,
    enum: ['pending', 'completed'],  // Only allows these two values
    default: 'pending'
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',  // Links to User model
    required: true
  }
}, {
  timestamps: true
});

// Create and export the Task model
const Task = mongoose.model('Task', taskSchema);
module.exports = Task;
