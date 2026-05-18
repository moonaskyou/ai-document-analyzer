import { useState, useRef } from 'react';
import Layout from '../components/Layout';

export default function Home() {
  const [file, setFile] = useState(null);
  const [documentText, setDocumentText] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState('');
  const [activeTab, setActiveTab] = useState('report');
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError('');
      setResults(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      setError('');
      setResults(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setDocumentText(data.fullText);
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch (err) {
      setError('Upload failed: ' + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!documentText) return;

    setIsAnalyzing(true);
    setError('');
    setResults(null);

    const questionsList = questions
      .split('\n')
      .map((q) => q.trim())
      .filter((q) => q.length > 0);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          documentText,
          questions: questionsList,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setResults(data);
      } else {
        setError(data.error || 'Analysis failed');
      }
    } catch (err) {
      setError('Analysis failed: ' + err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getAgentContent = (agentKey) => {
    return results?.agents?.[agentKey]?.content || 'No data';
  };

  return (
    <Layout title="Analyze Document">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">
            📄 AI Document Analyzer
          </h1>
          <p className="text-slate-400">
            Upload a document and let our 6 AI agents analyze it comprehensively
          </p>
        </div>

        {/* Upload Section */}
        {!documentText && (
          <div className="card max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold text-white mb-4">📤 Upload Document</h2>

            <div
              className="upload-zone"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept=".pdf,.txt,.md,.doc,.docx"
                className="hidden"
              />
              {file ? (
                <div>
                  <p className="text-green-400 text-lg mb-2">✅ {file.name}</p>
                  <p className="text-slate-400 text-sm">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-slate-300 text-lg mb-2">
                    📁 Drag & drop your document here
                  </p>
                  <p className="text-slate-500 text-sm">
                    Supports PDF, TXT, MD, DOCX (max 50MB)
                  </p>
                </div>
              )}
            </div>

            {file && (
              <div className="mt-4 flex justify-center">
                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="btn-primary disabled:opacity-50"
                >
                  {isUploading ? '⏳ Uploading...' : '🚀 Upload & Extract'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Document Preview & Analyze */}
        {documentText && !results && (
          <div className="card max-w-4xl mx-auto">
            <h2 className="text-xl font-semibold text-white mb-4">
              📝 Document Extracted
            </h2>

            <div className="bg-slate-900 rounded-lg p-4 mb-4 max-h-64 overflow-y-auto">
              <p className="text-slate-300 text-sm whitespace-pre-wrap">
                {documentText.substring(0, 2000)}
                {documentText.length > 2000 && '...'}
              </p>
            </div>

            <div className="mb-4">
              <label className="block text-slate-300 mb-2">
                ❓ Ask questions about the document (optional, one per line):
              </label>
              <textarea
                value={questions}
                onChange={(e) => setQuestions(e.target.value)}
                placeholder="What is the contract duration?&#10;What are the payment terms?&#10;Who are the parties involved?"
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                rows={3}
              />
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => {
                  setDocumentText('');
                  setFile(null);
                }}
                className="btn-secondary"
              >
                ← Back
              </button>
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="btn-primary disabled:opacity-50"
              >
                {isAnalyzing ? '⏳ Analyzing...' : '🔬 Analyze with 6 Agents'}
              </button>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="max-w-2xl mx-auto bg-red-900/50 border border-red-700 rounded-lg p-4">
            <p className="text-red-300">❌ {error}</p>
          </div>
        )}

        {/* Results */}
        {results && (
          <div className="space-y-6">
            {/* Stats Bar */}
            <div className="card">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-blue-400">
                    {results.agentCount}
                  </p>
                  <p className="text-slate-400 text-sm">Agents Used</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-400">
                    {results.tokenUsage?.total?.toLocaleString() || '0'}
                  </p>
                  <p className="text-slate-400 text-sm">Tokens Used</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-400">
                    {(results.timing?.total / 1000).toFixed(1)}s
                  </p>
                  <p className="text-slate-400 text-sm">Processing Time</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-400">
                    {results.document?.wordCount?.toLocaleString() || '0'}
                  </p>
                  <p className="text-slate-400 text-sm">Words Analyzed</p>
                </div>
              </div>
            </div>

            {/* Agent Tabs */}
            <div className="card">
              <div className="flex flex-wrap gap-2 mb-4 border-b border-slate-700 pb-4">
                {[
                  { key: 'report', label: '📊 Report', icon: '📊' },
                  { key: 'extraction', label: '📋 Extracted', icon: '📋' },
                  { key: 'legal', label: '⚖️ Legal', icon: '⚖️' },
                  { key: 'financial', label: '💰 Financial', icon: '💰' },
                  { key: 'compliance', label: '✅ Compliance', icon: '✅' },
                  ...(results.agents?.qa ? [{ key: 'qa', label: '❓ Q&A', icon: '❓' }] : []),
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      activeTab === tab.key
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="bg-slate-900 rounded-lg p-6 min-h-[400px]">
                <div className="prose prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-slate-300 text-sm font-sans leading-relaxed">
                    {getAgentContent(activeTab)}
                  </pre>
                </div>
              </div>
            </div>

            {/* Token Usage by Agent */}
            <div className="card">
              <h3 className="text-lg font-semibold text-white mb-4">
                📊 Token Usage by Agent
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {results.tokenUsage?.byAgent &&
                  Object.entries(results.tokenUsage.byAgent).map(([agent, tokens]) => (
                    <div key={agent} className="bg-slate-900 rounded-lg p-4">
                      <p className="text-slate-400 text-sm capitalize">
                        {agent.replace('_', ' ')}
                      </p>
                      <p className="text-xl font-bold text-blue-400">
                        {tokens.toLocaleString()}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Analyze Another */}
            <div className="text-center">
              <button
                onClick={() => {
                  setFile(null);
                  setDocumentText('');
                  setResults(null);
                  setQuestions('');
                }}
                className="btn-primary"
              >
                📤 Analyze Another Document
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
