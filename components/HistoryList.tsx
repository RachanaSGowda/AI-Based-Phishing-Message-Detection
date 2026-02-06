
import React from 'react';
import { HistoryItem } from '../types';

interface HistoryListProps {
  history: HistoryItem[];
  onClear: () => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onClear }) => {
  if (history.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Recent Scans</h2>
        <button 
          onClick={onClear}
          className="text-xs text-slate-500 hover:text-red-400 transition-colors"
        >
          Clear History
        </button>
      </div>
      <div className="space-y-3">
        {history.map((item) => (
          <div key={item.id} className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 flex items-center justify-between hover:border-slate-600 transition-all">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${item.status === 'Suspicious' ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
              <p className="text-slate-400 text-sm truncate max-w-[200px] md:max-w-sm">
                {item.messageContent}
              </p>
            </div>
            <div className="text-xs text-slate-500 whitespace-nowrap ml-4">
              {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;
