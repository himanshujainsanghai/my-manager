const express = require('express');
const Task = require('../models/Task');
const TaskCompletion = require('../models/TaskCompletion');
const { taskAppliesToDate } = require('../utils/schedule');

const router = express.Router();

// GET /api/daily?date=YYYY-MM-DD - Get tasks due for date + completion status
router.get('/', async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ error: 'date query required (YYYY-MM-DD)' });

    const tasks = await Task.find({ isActive: true });
    const applicable = tasks.filter((t) => taskAppliesToDate(t, date));

    const completions = await TaskCompletion.find({
      taskId: { $in: applicable.map((t) => t._id) },
      date,
    });

    const completionMap = Object.fromEntries(completions.map((c) => [c.taskId.toString(), c]));

    const items = applicable.map((task) => ({
      task: { id: task._id, title: task.title, description: task.description },
      completed: !!completionMap[task._id.toString()]?.completed,
      completion: completionMap[task._id.toString()] || null,
    }));

    res.json({ date, items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/daily/complete - Mark task complete/uncomplete for date
router.post('/complete', async (req, res) => {
  try {
    const { taskId, date, completed = true, notes } = req.body;
    if (!taskId || !date) return res.status(400).json({ error: 'taskId and date required' });

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    if (!taskAppliesToDate(task, date)) {
      return res.status(400).json({ error: 'Task does not apply to this date' });
    }

    const doc = await TaskCompletion.findOneAndUpdate(
      { taskId, date },
      { completed, completedAt: completed ? new Date() : null, notes },
      { new: true, upsert: true }
    );

    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
