import { useEffect, useState } from 'react';

type ErrorReport = {
  _id: string;
  message: string;
  line: number;
  time: string;
};

function App() {
  const [errors, setErrors] = useState<ErrorReport[]>([]);

  useEffect(() => {
    fetch('http://localhost:5000/errors')
      .then((res) => res.json())
      .then((data) => setErrors(data));
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>BugTrail</h1>
      <p>Total errors: {errors.length}</p>

      {errors.map((error) => (
        <div key={error._id} style={{ border: '1px solid gray', padding: 12, marginBottom: 12 }}>
          <strong>{error.message}</strong>
          <p>Line {error.line} · {new Date(error.time).toLocaleString()}</p>
        </div>
      ))}
    </main>
  );
}

export default App;