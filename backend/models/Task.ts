import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    scheduleType: {
      type: String,
      enum: ['daily', 'even_odd', 'weekday', 'specific'],
      required: true,
    },
    scheduleConfig: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Task', taskSchema);
