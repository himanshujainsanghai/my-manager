import { useState, useEffect } from 'react';
import { tasksApi } from '../api';
import type { Task } from '../types';
import { TaskForm } from './TaskForm';

const DAYS = [
  { n: 0, label: 'Sun' },
  { n: 1, label: 'Mon' },
  { n: 2, label: 'Tue' },
  { n: 3, label: 'Wed' },
  { n: 4, label: 'Thu' },
  { n: 5, label: 'Fri' },
  { n: 6, label: 'Sat' },
];

function scheduleLabel(task: Task): string {
  const { scheduleType, scheduleConfig } = task;
  switch (scheduleType) {
    case 'daily':
      return 'Daily';
    case 'even_odd':
      return scheduleConfig.appliesTo === 'even' ? 'Even days' : 'Odd days';
    case 'weekday': {
      const days = scheduleConfig.days || [];
      if (days.length === 0) return 'Weekday';
      return days
        .sort((a, b) => a - b)
        .map((d) => DAYS.find((x) => x.n === d)?.label || d)
        .join(', ');
    }
    case 'specific': {
      const dates = scheduleConfig.dates || [];
      return dates.length ? `Specific: ${dates.join(', ')}` : 'Specific dates';
    }
    default:
      return scheduleType;
  }
}

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Task | null>(null);
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await tasksApi.list();
      setTasks(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = () => {
    setShowForm(false);
    setEditing(null);
    load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this task?')) return;
    try {
      await tasksApi.delete(id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to delete');
    }
  };

  return (
    <section className="task-manager">
      <h2>Manage Tasks</h2>
      <button className="btn primary" onClick={() => setShowForm(true)}>
        Add task
      </button>

      {error && <p className="error">{error}</p>}
      {loading && <p className="muted">Loading…</p>}

      {!loading && tasks.length === 0 && (
        <p className="muted">No tasks yet. Add one to get started.</p>
      )}

      {!loading && tasks.length > 0 && (
        <ul className="task-list admin">
          {tasks.map((t) => (
            <li key={t._id}>
              <div className="task-row">
                <div>
                  <span className="task-title">{t.title}</span>
                  {t.description && (
                    <span className="task-desc">{t.description}</span>
                  )}
                  <span className="schedule-badge">{scheduleLabel(t)}</span>
                </div>
                <div className="actions">
                  <button
                    className="btn small"
                    onClick={() => {
                      setEditing(t);
                      setShowForm(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn small danger"
                    onClick={() => handleDelete(t._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {(showForm || editing) && (
        <TaskForm
          task={editing}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}
    </section>
  );
}
