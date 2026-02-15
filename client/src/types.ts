export type ScheduleType = 'daily' | 'even_odd' | 'weekday' | 'specific';

export interface ScheduleConfig {
  appliesTo?: 'even' | 'odd';
  days?: number[];
  dates?: string[];
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  scheduleType: ScheduleType;
  scheduleConfig: ScheduleConfig;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DailyItem {
  task: { id: string; title: string; description: string };
  completed: boolean;
  completion: { _id: string; completed: boolean; notes?: string } | null;
}

export interface DailyResponse {
  date: string;
  items: DailyItem[];
}
