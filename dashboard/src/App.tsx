import { useEffect, useState } from 'react';

type Issue = {
  _id: { message: string; file: string; line: number };
  count: number;
  lastSeen: string;
  breadcrumbs?: string[];
};

function App() {
  const [issues, setIssues] = useState<Issue[]>([]);

  useEffect(() => {
    fetch('http://localhost:5000/issues')
      .then((res) => res.json())
      .then((data) => setIssues(data));
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>BugTrail</h1>
      <p>Total issues: {issues.length}</p>

      {issues.map((issue) => (
        <div key={JSON.stringify(issue._id)} style={{ border: '1px solid gray', padding: 12, marginBottom: 12 }}>
          <strong>{issue._id.message}</strong>
          <p>         
               {issue._id.line ? `Line ${issue._id.line} · ` : ''}Happened {issue.count} times · Last seen{' '}
            {new Date(issue.lastSeen).toLocaleString()}
          </p>
          <ol>
            {issue.breadcrumbs?.map((step, i) => <li key={i}>{step}</li>)}
          </ol>
        </div>
      ))}
    </main>
  );
}

export default App;