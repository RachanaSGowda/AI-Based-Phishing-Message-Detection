
import React, { useState, useCallback, useEffect } from 'react';
import Layout from './components/Layout';
import AnalysisCard from './components/AnalysisCard';
import HistoryList from './components/HistoryList';
import { analyzeMessage } from './services/geminiService';
import { AnalysisResult, HistoryItem } from './types';

const App: React.FC = () => {
  const [message, setMessage] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('phishshield_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('phishshield_history', JSON.stringify(history));
  }, [history]);

  const handleAnalyze = async () => {
    if (!message.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);
    setError(null);

    try {
      const analysis = await analyzeMessage(message);
      setResult(analysis);
      
      const newHistoryItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        messageContent: message,
        ...analysis,
      };
      
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 5));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('phishshield_history');
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Intro Section */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Stop Phishing Before It Starts.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Paste any suspicious email, SMS, or social media message below. 
            Our AI-powered analyzer identifies threats, malicious links, and emotional manipulation.
          </p>
        </div>

        {/* Input Area */}
        <div className="bg-slate-800/30 border border-slate-700 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
          <div className="relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Paste the message content here... (e.g., 'Your account is locked! Click here to login...')"
              className="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            />
            {message && (
              <button 
                onClick={() => setMessage('')}
                className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 transition-colors"
              >
                <i className="fas fa-circle-xmark"></i>
              </button>
            )}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-slate-500 text-xs">
              <div className="flex items-center gap-1">
                <i className="fas fa-lock"></i>
                <span>Secure Analysis</span>
              </div>
              <div className="flex items-center gap-1">
                <i className="fas fa-bolt"></i>
                <span>Fast Results</span>
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !message.trim()}
              className={`w-full sm:w-auto px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                isAnalyzing || !message.trim()
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-magnifying-glass"></i>
                  <span>Analyze Message</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results and Error Handling */}
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center gap-3">
            <i className="fas fa-circle-exclamation text-lg"></i>
            {error}
          </div>
        )}

        {result && <AnalysisCard result={result} />}

        {/* Protection Checklist */}
        {!result && !isAnalyzing && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 opacity-80">
            <div className="p-4 bg-slate-800/20 border border-slate-800 rounded-xl">
              <i className="fas fa-clock text-blue-400 mb-2"></i>
              <h4 className="text-sm font-bold text-slate-200">Urgency Check</h4>
              <p className="text-xs text-slate-500">Detects artificial time pressure or threats.</p>
            </div>
            <div className="p-4 bg-slate-800/20 border border-slate-800 rounded-xl">
              <i className="fas fa-link text-blue-400 mb-2"></i>
              <h4 className="text-sm font-bold text-slate-200">Link Inspection</h4>
              <p className="text-xs text-slate-500">Analyzes URLs for misdirection or spoofing.</p>
            </div>
            <div className="p-4 bg-slate-800/20 border border-slate-800 rounded-xl">
              <i className="fas fa-id-card text-blue-400 mb-2"></i>
              <h4 className="text-sm font-bold text-slate-200">Data Extraction</h4>
              <p className="text-xs text-slate-500">Flags requests for passwords or credit cards.</p>
            </div>
          </div>
        )}

        {/* History Component */}
        <HistoryList history={history} onClear={clearHistory} />
      </div>
    </Layout>
  );
};

export default App;
