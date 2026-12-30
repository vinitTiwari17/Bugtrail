import { useEffect, useState } from 'react';

type Issue = {
  _id: { message: string; file?: string; line?: number };
  count: number;
  lastSeen: string;
  breadcrumbs?: string[];
};

const FILTERS = ['All', 'Crash', 'Promise', 'API'];

function getType(message: string) {
  if (message.startsWith('API failed') || message.startsWith('Network error')) return 'API';
  if (message.startsWith('Unhandled promise')) return 'Promise';
  return 'Crash';
}

function App() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [filter, setFilter] = useState('All');
  const [status, setStatus] = useState('Loading...');

  useEffect(() => {
    const load = () =>
            fetch((import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/issues')
        .then((res) => res.json())
        .then((data) => {
          setIssues(data);
          setStatus('Live');
        })
        .catch(() => setStatus('Server not reachable'));

    load();
    const timer = setInterval(load, 5000); // refresh every 5 seconds
    return () => clearInterval(timer);
  }, []);

  const shown = issues.filter((i) => filter === 'All' || getType(i._id.message) === filter);
  const events = issues.reduce((sum, i) => sum + i.count, 0);

  return (
    <main>
      <header>
        <h1>BugTrail</h1>
        <span className="status">{status}</span>
      </header>

      <section className="stats">
        <div><b>{issues.length}</b>Issues</div>
        <div><b>{events}</b>Total events</div>
      </section>

      <nav>
        {FILTERS.map((name) => (
          <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </nav>

      {shown.length === 0 && <p>No issues to show.</p>}

      {shown.map((issue) => (
        <article key={JSON.stringify(issue._id)}>
          <span className={'badge ' + getType(issue._id.message)}>{getType(issue._id.message)}</span>
          <h2>{issue._id.message}</h2>
          <p>
            {issue._id.line ? `Line ${issue._id.line} · ` : ''}
            {issue.count} {issue.count === 1 ? 'time' : 'times'} · Last seen{' '}
            {new Date(issue.lastSeen).toLocaleString()}
          </p>
          <details>
            <summary>Steps before the error</summary>
            <ol>
              {issue.breadcrumbs?.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
          </details>
        </article>
      ))}
    </main>
  );
}

export default App;