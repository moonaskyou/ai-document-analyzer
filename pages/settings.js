import { useState } from 'react';
import Layout from '../components/Layout';

export default function Settings() {
  const [apiKey, setApiKey] = useState('');
  const [apiUrl, setApiUrl] = useState('https://api.xiaomimimo.com/v1');
  const [model, setModel] = useState('MiMo-V2.5');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to .env or a config API
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <Layout title="Settings">
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">⚙️ Settings</h1>
          <p className="text-slate-400">Configure your AI Document Analyzer</p>
        </div>

        {/* API Configuration */}
        <div className="card">
          <h2 className="text-xl font-semibold text-white mb-4">🔌 API Configuration</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">API Key</label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your MiMo API key"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
              />
              <p className="text-slate-500 text-sm mt-1">
                Get your API key from{' '}
                <a
                  href="https://platform.xiaomimimo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  platform.xiaomimimo.com
                </a>
              </p>
            </div>

            <div>
              <label className="block text-slate-300 mb-2">API URL</label>
              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">Model</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="MiMo-V2.5">MiMo V2.5 (Recommended)</option>
                <option value="MiMo-V2.5-Pro">MiMo V2.5 Pro</option>
                <option value="MiMo-V2.5-Omni">MiMo V2.5 Omni</option>
              </select>
            </div>

            <button onClick={handleSave} className="btn-primary w-full">
              {saved ? '✅ Saved!' : '💾 Save Configuration'}
            </button>
          </div>
        </div>

        {/* Agent Configuration */}
        <div className="card">
          <h2 className="text-xl font-semibold text-white mb-4">🤖 Agent Pipeline</h2>

          <div className="space-y-3">
            {[
              { name: 'Extractor', desc: 'Extracts key information from documents', status: 'active' },
              { name: 'Legal Analyzer', desc: 'Analyzes legal terms and risks', status: 'active' },
              { name: 'Financial Analyst', desc: 'Analyzes financial terms and implications', status: 'active' },
              { name: 'Compliance Checker', desc: 'Checks regulatory compliance', status: 'active' },
              { name: 'Q&A Agent', desc: 'Answers questions about documents', status: 'active' },
              { name: 'Report Writer', desc: 'Generates comprehensive analysis reports', status: 'active' },
            ].map((agent) => (
              <div
                key={agent.name}
                className="flex items-center justify-between bg-slate-900 rounded-lg p-4"
              >
                <div>
                  <p className="text-white font-medium">{agent.name}</p>
                  <p className="text-slate-400 text-sm">{agent.desc}</p>
                </div>
                <span className="text-green-400 text-sm bg-green-900/50 px-3 py-1 rounded-full">
                  ● Active
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Token Usage Info */}
        <div className="card">
          <h2 className="text-xl font-semibold text-white mb-4">📊 Token Consumption</h2>

          <div className="bg-slate-900 rounded-lg p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-400">Per Document Analysis:</span>
              <span className="text-blue-400 font-semibold">50,000 - 100,000 tokens</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Agents per Analysis:</span>
              <span className="text-blue-400 font-semibold">5-6 agents</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">API Calls per Analysis:</span>
              <span className="text-blue-400 font-semibold">6-8 calls</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Est. Daily (10 docs):</span>
              <span className="text-green-400 font-semibold">500K - 1M tokens</span>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="card">
          <h2 className="text-xl font-semibold text-white mb-4">ℹ️ About</h2>
          <div className="text-slate-400 space-y-2">
            <p>
              <strong className="text-white">AI Document Analyzer</strong> uses a
              multi-agent pipeline to comprehensively analyze documents.
            </p>
            <p>
              Powered by <span className="text-blue-400">Xiaomi MiMo V2.5</span>{' '}
              API with OpenAI-compatible format.
            </p>
            <p>Built for the MiMo Orbit 100T Token Creator Program.</p>
            <p className="text-slate-500 text-sm mt-4">v1.0.0</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
