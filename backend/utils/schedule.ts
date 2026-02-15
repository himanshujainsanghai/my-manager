interface TaskDoc {
  scheduleType: string;
  scheduleConfig?: { appliesTo?: string; days?: number[]; dates?: string[] };
}

export function taskAppliesToDate(task: TaskDoc, dateStr: string): boolean {
  const date = new Date(dateStr + 'T12:00:00Z');
  const dayOfMonth = date.getUTCDate();
  const dayOfWeek = date.getUTCDay();

  const { scheduleType, scheduleConfig = {} } = task;

  switch (scheduleType) {
    case 'daily':
      return true;
    case 'even_odd': {
      const appliesTo = scheduleConfig.appliesTo;
      if (appliesTo === 'even') return dayOfMonth % 2 === 0;
      if (appliesTo === 'odd') return dayOfMonth % 2 === 1;
      return false;
    }
    case 'weekday':
      return (scheduleConfig.days || []).includes(dayOfWeek);
    case 'specific':
      return (scheduleConfig.dates || []).includes(dateStr);
    default:
      return false;
  }
}
