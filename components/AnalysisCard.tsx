
import React from 'react';
import { AnalysisResult } from '../types';

interface AnalysisCardProps {
  result: AnalysisResult;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ result }) => {
  const isSuspicious = result.status === 'Suspicious';

  return (
    <div className={`mt-6 p-6 rounded-xl border-2 transition-all duration-500 transform animate-in slide-in-from-bottom-4 ${
      isSuspicious 
        ? 'bg-red-500/10 border-red-500/30' 
        : 'bg-emerald-500/10 border-emerald-500/30'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-full ${isSuspicious ? 'bg-red-500' : 'bg-emerald-500'}`}>
          <i className={`fas ${isSuspicious ? 'fa-triangle-exclamation' : 'fa-circle-check'} text-white text-xl`}></i>
        </div>
        <div>
          <h3 className={`text-lg font-bold mb-1 ${isSuspicious ? 'text-red-400' : 'text-emerald-400'}`}>
            {isSuspicious ? 'PHISHING DETECTED' : 'MESSAGE APPEARS SAFE'}
          </h3>
          <p className="text-slate-300 leading-relaxed italic">
            "{result.reason}"
          </p>
          <div className="mt-4 flex gap-2">
            {isSuspicious ? (
              <>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40">Urgency</span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/40">Suspicious Link</span>
              </>
            ) : (
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">Clean</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;
