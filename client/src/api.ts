import type { Task, DailyResponse } from './types';

const BASE = import.meta.env.VITE_BACKEND_URL
  ? `${String(import.meta.env.VITE_BACKEND_URL).replace(/\/$/, '')}/api`
  : '/api';

async function fetchApi<T>(url: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(BASE + url, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...opts?.headers },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const tasksApi = {
  list: () => fetchApi<Task[]>('/tasks'),
  get: (id: string) => fetchApi<Task>(`/tasks/${id}`),
  create: (body: Partial<Task>) =>
    fetchApi<Task>('/tasks', { method: 'POST', body: JSON.stringify(body) }),
  update: (id: string, body: Partial<Task>) =>
    fetchApi<Task>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (id: string) =>
    fetchApi<{ deleted: boolean }>(`/tasks/${id}`, { method: 'DELETE' }),
};

export const dailyApi = {
  get: (date: string) => fetchApi<DailyResponse>(`/daily?date=${date}`),
  complete: (taskId: string, date: string, completed: boolean, notes?: string) =>
    fetchApi('/daily/complete', {
      method: 'POST',
      body: JSON.stringify({ taskId, date, completed, notes }),
    }),
};
