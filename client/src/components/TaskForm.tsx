import { useState, useEffect } from 'react';
import { tasksApi } from '../api';
import type { Task, ScheduleType, ScheduleConfig } from '../types';

const DAYS = [
  { n: 0, label: 'Sun' },
  { n: 1, label: 'Mon' },
  { n: 2, label: 'Tue' },
  { n: 3, label: 'Wed' },
  { n: 4, label: 'Thu' },
  { n: 5, label: 'Fri' },
  { n: 6, label: 'Sat' },
];

interface Props {
  task: Task | null;
  onSave: () => void;
  onCancel: () => void;
}

export function TaskForm({ task, onSave, onCancel }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [scheduleType, setScheduleType] = useState<ScheduleType>('daily');
  const [scheduleConfig, setScheduleConfig] = useState<ScheduleConfig>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setScheduleType(task.scheduleType);
      setScheduleConfig(task.scheduleConfig || {});
    } else {
      setTitle('');
      setDescription('');
      setScheduleType('daily');
      setScheduleConfig({});
    }
  }, [task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      if (task) {
        await tasksApi.update(task._id, {
          title: title.trim(),
          description: description.trim(),
          scheduleType,
          scheduleConfig,
        });
      } else {
        await tasksApi.create({
          title: title.trim(),
          description: description.trim(),
          scheduleType,
          scheduleConfig,
        });
      }
      onSave();
    } finally {
      setSaving(false);
    }
  };

  const addSpecificDate = () => {
    const d = new Date().toISOString().slice(0, 10);
    setScheduleConfig((c) => ({
      ...c,
      dates: [...(c.dates || []), d],
    }));
  };

  const removeSpecificDate = (idx: number) => {
    setScheduleConfig((c) => ({
      ...c,
      dates: (c.dates || []).filter((_, i) => i !== idx),
    }));
  };

  const updateSpecificDate = (idx: number, val: string) => {
    setScheduleConfig((c) => {
      const dates = [...(c.dates || [])];
      dates[idx] = val;
      return { ...c, dates };
    });
  };

  const toggleDay = (n: number) => {
    setScheduleConfig((c) => {
      const days = c.days || [];
      const next = days.includes(n)
        ? days.filter((d) => d !== n)
        : [...days, n].sort((a, b) => a - b);
      return { ...c, days: next };
    });
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h3>{task ? 'Edit task' : 'Add task'}</h3>

        <label>
          Title *
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task name"
            required
          />
        </label>

        <label>
          Description
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional details"
          />
        </label>

        <label>
          Schedule
          <select
            value={scheduleType}
            onChange={(e) => {
              const v = e.target.value as ScheduleType;
              setScheduleType(v);
              if (v === 'even_odd' && !scheduleConfig.appliesTo) {
                setScheduleConfig((c) => ({ ...c, appliesTo: 'even' }));
              }
            }}
          >
            <option value="daily">Daily</option>
            <option value="even_odd">Even / Odd days</option>
            <option value="weekday">Weekday</option>
            <option value="specific">Specific dates</option>
          </select>
        </label>

        {scheduleType === 'even_odd' && (
          <div className="schedule-options">
            <label className="radio-row">
              <input
                type="radio"
                name="appliesTo"
                checked={scheduleConfig.appliesTo === 'even'}
                onChange={() =>
                  setScheduleConfig((c) => ({ ...c, appliesTo: 'even' }))
                }
              />
              Even days (2, 4, 6…)
            </label>
            <label className="radio-row">
              <input
                type="radio"
                name="appliesTo"
                checked={scheduleConfig.appliesTo === 'odd'}
                onChange={() =>
                  setScheduleConfig((c) => ({ ...c, appliesTo: 'odd' }))
                }
              />
              Odd days (1, 3, 5…)
            </label>
          </div>
        )}

        {scheduleType === 'weekday' && (
          <div className="schedule-options">
            <span className="label-small">Days of week</span>
            <div className="day-chips">
              {DAYS.map((d) => (
                <label key={d.n} className="chip">
                  <input
                    type="checkbox"
                    checked={(scheduleConfig.days || []).includes(d.n)}
                    onChange={() => toggleDay(d.n)}
                  />
                  {d.label}
                </label>
              ))}
            </div>
          </div>
        )}

        {scheduleType === 'specific' && (
          <div className="schedule-options">
            <div className="specific-dates">
              {(scheduleConfig.dates || []).map((d, i) => (
                <div key={i} className="date-row-inline">
                  <input
                    type="date"
                    value={d}
                    onChange={(e) => updateSpecificDate(i, e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn small"
                    onClick={() => removeSpecificDate(i)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="btn small" onClick={addSpecificDate}>
              Add date
            </button>
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn primary" disabled={saving}>
            {saving ? 'Saving…' : task ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  );
}
