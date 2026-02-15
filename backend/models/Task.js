const mongoose = require('mongoose');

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
      // daily: {}
      // even_odd: { appliesTo: 'even' | 'odd' }
      // weekday: { days: [0,1,2,3,4,5,6] } 0=Sun
      // specific: { dates: ['YYYY-MM-DD', ...] }
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);
