
import React from 'react';
import { FaceIcon, HistoryIcon } from './icons/Icons';

interface WelcomeProps {
  onStart: () => void;
  onViewHistory: () => void;
  hasHistory: boolean;
}

export const Welcome: React.FC<WelcomeProps> = ({ onStart, onViewHistory, hasHistory }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-4">
      <div className="bg-white/60 backdrop-blur-sm p-8 rounded-full shadow-lg mb-8 border border-slate-200">
        <FaceIcon className="w-24 h-24 text-teal-500" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
        AI Skin Analyzer
      </h1>
      <p className="max-w-xl text-lg text-slate-600 mb-8">
        Unlock the secrets to your skin. Get a personalized analysis and routine powered by AI.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onStart}
          className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-teal-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-300"
        >
          Start New Analysis
        </button>
        {hasHistory && (
          <button
            onClick={onViewHistory}
            className="bg-white text-teal-500 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-slate-100 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-300 border border-teal-500 flex items-center justify-center gap-2"
          >
            <HistoryIcon className="w-5 h-5" />
            View Past Reports
          </button>
        )}
      </div>
    </div>
  );
};
