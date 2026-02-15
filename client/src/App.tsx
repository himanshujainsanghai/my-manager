import { useState } from 'react';
import { DailyView } from './components/DailyView';
import { TaskManager } from './components/TaskManager';
import './App.css';

type Tab = 'daily' | 'tasks';

function App() {
  const [tab, setTab] = useState<Tab>('daily');

  return (
    <div className="app">
      <header>
        <h1>Task Scheduler</h1>
        <nav>
          <button
            className={tab === 'daily' ? 'active' : ''}
            onClick={() => setTab('daily')}
          >
            Today
          </button>
          <button
            className={tab === 'tasks' ? 'active' : ''}
            onClick={() => setTab('tasks')}
          >
            Manage tasks
          </button>
        </nav>
      </header>

      <main>
        {tab === 'daily' && <DailyView />}
        {tab === 'tasks' && <TaskManager />}
      </main>
    </div>
  );
}

export default App;
