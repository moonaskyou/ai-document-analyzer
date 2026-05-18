import { useState, useEffect } from 'react';
import Layout from '../components/Layout';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/documents');
      const data = await res.json();
      if (data.success) {
        setHistory(data.documents || []);
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    if (!confirm('Clear all history?')) return;
    try {
      await fetch('/api/documents', { method: 'DELETE' });
      setHistory([]);
    } catch (err) {
      console.error('Failed to clear history:', err);
    }
  };

  return (
    <Layout title="Analysis History">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">📋 Analysis History</h1>
            <p className="text-slate-400">View your past document analyses</p>
          </div>
          {history.length > 0 && (
            <button onClick={clearHistory} className="btn-secondary">
              🗑️ Clear All
            </button>
          )}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-400">⏳ Loading history...</p>
          </div>
        ) : history.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-slate-400 text-lg mb-4">📭 No analyses yet</p>
            <a href="/" className="btn-primary inline-block">
              📤 Analyze Your First Document
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((entry) => (
              <div key={entry.id} className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      📄 {entry.filename}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {new Date(entry.analyzedAt).toLocaleString()}
                    </p>
                    {entry.summary && (
                      <p className="text-slate-500 text-sm mt-2 line-clamp-2">
                        {entry.summary}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-blue-400 font-semibold">
                      {entry.tokenUsage?.total?.toLocaleString() || '0'} tokens
                    </p>
                    <p className="text-slate-500 text-sm">
                      ID: {entry.id?.substring(0, 12)}...
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        {history.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">📊 Total Usage</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-slate-900 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-blue-400">{history.length}</p>
                <p className="text-slate-400 text-sm">Documents Analyzed</p>
              </div>
              <div className="bg-slate-900 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">
                  {history.reduce((sum, e) => sum + (e.tokenUsage?.total || 0), 0).toLocaleString()}
                </p>
                <p className="text-slate-400 text-sm">Total Tokens Used</p>
              </div>
              <div className="bg-slate-900 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-yellow-400">
                  {history.length > 0 ? Math.round(history.reduce((sum, e) => sum + (e.tokenUsage?.total || 0), 0) / history.length).toLocaleString() : 0}
                </p>
                <p className="text-slate-400 text-sm">Avg Tokens/Doc</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
