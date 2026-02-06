
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col text-slate-200">
      <header className="bg-slate-900 border-b border-slate-800 py-4 px-6 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <i className="fas fa-shield-halved text-white text-xl"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              PhishShield<span className="text-blue-500 underline decoration-2 underline-offset-4">AI</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm text-slate-400">
            <span>Enterprise Security</span>
            <span>•</span>
            <span>Real-time Analysis</span>
          </div>
        </div>
      </header>

      <main className="flex-grow py-8 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-6 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm text-center md:text-left">
          <p>© 2024 PhishShield AI. Protect your digital identity.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Security Tips</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
