import Head from 'next/head';

export default function Layout({ children, title = 'AI Document Analyzer' }) {
  return (
    <>
      <Head>
        <title>{title} | AI Document Analyzer</title>
        <meta name="description" content="AI-powered multi-agent document analysis using Xiaomi MiMo API" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="min-h-screen bg-slate-900">
        {/* Navigation */}
        <nav className="bg-slate-800 border-b border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <a href="/" className="flex items-center space-x-2">
                  <span className="text-2xl">📄</span>
                  <span className="text-xl font-bold text-white">AI Document Analyzer</span>
                </a>
                <span className="ml-3 text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
                  MiMo V2.5
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <a href="/" className="text-slate-300 hover:text-white transition-colors">
                  📤 Analyze
                </a>
                <a href="/history" className="text-slate-300 hover:text-white transition-colors">
                  📋 History
                </a>
                <a href="/settings" className="text-slate-300 hover:text-white transition-colors">
                  ⚙️ Settings
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-slate-800 border-t border-slate-700 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">
                Powered by <span className="text-blue-400">Xiaomi MiMo V2.5</span> API
              </p>
              <p className="text-slate-500 text-sm">
                AI Document Analyzer v1.0.0
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
