import { useState, useEffect } from 'react';
import { dailyApi } from '../api';
import type { DailyItem } from '../types';
import { todayStr, formatDate } from '../utils/date';

export function DailyView() {
  const [date, setDate] = useState(todayStr());
  const [items, setItems] = useState<DailyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await dailyApi.get(date);
      setItems(res.items);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [date]);

  const toggle = async (taskId: string, completed: boolean) => {
    try {
      await dailyApi.complete(taskId, date, !completed);
      setItems((prev) =>
        prev.map((i) =>
          i.task.id === taskId ? { ...i, completed: !completed } : i
        )
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to update');
    }
  };

  return (
    <section className="daily-view">
      <h2>Today</h2>
      <div className="date-row">
        <label>
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <span className="date-display">{formatDate(date)}</span>
      </div>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading…</p>}

      {!loading && items.length === 0 && (
        <p className="muted">No tasks scheduled for this date.</p>
      )}

      {!loading && items.length > 0 && (
        <ul className="task-list">
          {items.map((item) => (
            <li key={item.task.id} className={item.completed ? 'done' : ''}>
              <label className="task-item">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggle(item.task.id, item.completed)}
                />
                <span className="task-title">{item.task.title}</span>
                {item.task.description && (
                  <span className="task-desc">{item.task.description}</span>
                )}
              </label>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
