import React, { useEffect, useState } from 'react';
import './App.css';

interface SportsData {
  status: string;
  message: string;
}

const App: React.FC = () => {
  const [data, setData] = useState<SportsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBackendData();
  }, []);

  const fetchBackendData = async () => {
    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL;
      console.log('Backend URL:', backendUrl);

      const response = await fetch(`${backendUrl}/api/health`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const result = await response.json();
        setData(result);
      } else {
        setError(`Error: ${response.status}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      console.error('Backend connection error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <header className="app-header">
          <h1>⚽ Sport Hub</h1>
          <p>Your Ultimate Sports Companion</p>
        </header>

        <main className="app-main">
          <section className="status-section">
            <h2>Backend Connection Status</h2>
            {loading && <p className="loading">Connecting to backend...</p>}
            {error && (
              <div className="error-box">
                <p className="error">❌ Connection Error</p>
                <p>{error}</p>
                <p className="backend-url">
                  Backend: {process.env.REACT_APP_BACKEND_URL}
                </p>
              </div>
            )}
            {data && (
              <div className="success-box">
                <p className="success">✅ Connected</p>
                <p>Status: {data.status}</p>
                <p>Message: {data.message}</p>
              </div>
            )}
          </section>

          <section className="features-section">
            <h2>Features</h2>
            <ul>
              <li>⚽ Live Sports Updates</li>
              <li>📊 Performance Tracking</li>
              <li>🎯 Event Management</li>
              <li>📱 Mobile Optimized</li>
            </ul>
          </section>

          <button onClick={fetchBackendData} className="retry-btn">
            🔄 Retry Connection
          </button>
        </main>
      </div>
    </div>
  );
};

export default App;