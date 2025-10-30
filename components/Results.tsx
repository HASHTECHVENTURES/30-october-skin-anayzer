import React from 'react';
import { Report } from '../types';
import { SKIN_PARAMETERS } from '../constants';

interface ResultsProps {
  report: Report;
  onStartNew: () => void;
  onBackToHistory?: () => void;
}

const getSeverityColor = (severity: 'Mild' | 'Medium' | 'Severe' | 'N/A') => {
  switch (severity) {
    case 'Mild': return 'bg-yellow-400 text-yellow-800';
    case 'Medium': return 'bg-orange-400 text-orange-800';
    case 'Severe': return 'bg-red-500 text-red-100';
    default: return 'bg-green-400 text-green-800';
  }
};

const getRatingColor = (rating: number) => {
  if (rating <= 3) return 'bg-green-500';
  if (rating <= 6) return 'bg-yellow-500';
  if (rating <= 8) return 'bg-orange-500';
  return 'bg-red-500';
};

const Results: React.FC<ResultsProps> = ({ report, onStartNew, onBackToHistory }) => {
  const { result, userData, date, faceImages } = report;

  return (
    <div className="space-y-8">
      <header className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-teal-600">Your Skin Analysis Report</h1>
                <p className="text-slate-500 mt-1">For: {userData.name} | Generated on: {date}</p>
            </div>
            {onBackToHistory && (
                 <button onClick={onBackToHistory} className="text-sm bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-full hover:bg-slate-300">
                    &larr; Back to History
                </button>
            )}
        </div>
      </header>

      {/* Overall Summary */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">Overall Summary</h2>
        <div className={`inline-block text-sm font-bold px-3 py-1 rounded-full mb-4 ${getSeverityColor(result.overallSeverity)}`}>
          Overall Concern: {result.overallSeverity}
        </div>
        <p className="text-slate-600 leading-relaxed">{result.summary}</p>
      </div>

      {/* Captured Images */}
      {faceImages && faceImages.length === 3 && (
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Images Used for Analysis</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {faceImages.map((image, index) => (
                <div key={index} className="text-center">
                  <img 
                    src={image} 
                    alt={['Front Face', 'Right Side', 'Left Side'][index]} 
                    className="rounded-lg shadow-md border border-slate-200 aspect-square object-cover w-full" 
                  />
                  <p className="text-sm font-semibold text-slate-600 mt-2">
                    {['Front Face', 'Right Side', 'Left Side'][index]}
                  </p>
                </div>
              ))}
            </div>
          </div>
      )}

      {/* Detailed Analysis */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Detailed Analysis</h2>
        <div className="space-y-5">
          {SKIN_PARAMETERS.map(paramName => {
            const paramData = result.parameters.find(p => p.category === paramName);
            if (!paramData) return null;
            return (
              <div key={paramData.category}>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-semibold text-slate-700">{paramData.category}</h3>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${getSeverityColor(paramData.severity)}`}>
                    {paramData.severity}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className={`h-2.5 rounded-full ${getRatingColor(paramData.rating)}`} style={{ width: `${paramData.rating * 10}%` }}></div>
                  </div>
                  <span className="font-bold text-slate-800 w-8 text-right">{paramData.rating}/10</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">{paramData.description}</p>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Recommended Routine */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Recommended Routine</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-teal-600 mb-2">☀️ Morning Routine</h3>
            <ul className="list-disc list-inside space-y-1 text-slate-600">
              {result.routine.morning.map((step, i) => <li key={i}>{step}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-teal-600 mb-2">🌙 Evening Routine</h3>
            <ul className="list-disc list-inside space-y-1 text-slate-600">
              {result.routine.evening.map((step, i) => <li key={i}>{step}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center pt-4">
        <button onClick={onStartNew} className="bg-teal-500 text-white font-bold py-3 px-12 rounded-full shadow-lg hover:bg-teal-600 transition-transform transform hover:scale-105">
          Start New Analysis
        </button>
      </div>
    </div>
  );
};

export default Results;