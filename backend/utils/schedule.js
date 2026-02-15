/**
 * Check if a task's schedule rule applies to a given date.
 * @param {Object} task - Task with scheduleType and scheduleConfig
 * @param {string} dateStr - YYYY-MM-DD
 * @returns {boolean}
 */
function taskAppliesToDate(task, dateStr) {
  const date = new Date(dateStr + 'T12:00:00Z');
  const dayOfMonth = date.getUTCDate();
  const dayOfWeek = date.getUTCDay(); // 0=Sun, 6=Sat

  const { scheduleType, scheduleConfig = {} } = task;

  switch (scheduleType) {
    case 'daily':
      return true;

    case 'even_odd':
      const appliesTo = scheduleConfig.appliesTo;
      if (appliesTo === 'even') return dayOfMonth % 2 === 0;
      if (appliesTo === 'odd') return dayOfMonth % 2 === 1;
      return false;

    case 'weekday':
      const days = scheduleConfig.days || [];
      return days.includes(dayOfWeek);

    case 'specific':
      const dates = scheduleConfig.dates || [];
      return dates.includes(dateStr);

    default:
      return false;
  }
}

module.exports = { taskAppliesToDate };
