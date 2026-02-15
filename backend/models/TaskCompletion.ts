import mongoose from 'mongoose';

const taskCompletionSchema = new mongoose.Schema(
  {
    taskId: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
    date: { type: String, required: true },
    completed: { type: Boolean, default: true },
    completedAt: { type: Date },
    notes: { type: String },
  },
  { timestamps: true }
);

taskCompletionSchema.index({ taskId: 1, date: 1 }, { unique: true });

export default mongoose.model('TaskCompletion', taskCompletionSchema);
