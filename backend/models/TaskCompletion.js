const mongoose = require('mongoose');

const taskCompletionSchema = new mongoose.Schema(
  {
    taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    completed: { type: Boolean, default: true },
    completedAt: { type: Date },
    notes: { type: String },
  },
  { timestamps: true }
);

taskCompletionSchema.index({ taskId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('TaskCompletion', taskCompletionSchema);
