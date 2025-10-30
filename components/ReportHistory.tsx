
import React from 'react';
import { Report } from '../types';
import { HistoryIcon } from './icons/Icons';

interface ReportHistoryProps {
  reports: Report[];
  onViewReport: (report: Report) => void;
  onStartNew: () => void;
}

const ReportHistory: React.FC<ReportHistoryProps> = ({ reports, onViewReport, onStartNew }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-teal-600">Report History</h2>
        <HistoryIcon className="w-8 h-8 text-teal-500" />
      </div>

      {reports.length === 0 ? (
        <div className="text-center py-12">
            <p className="text-slate-500 mb-6">You don't have any past reports yet.</p>
            <button
                onClick={onStartNew}
                className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-teal-600 transition-transform transform hover:scale-105"
            >
                Start Your First Analysis
            </button>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <div
              key={report.id}
              onClick={() => onViewReport(report)}
              className="p-4 border rounded-lg hover:bg-teal-50 hover:border-teal-400 cursor-pointer transition-colors flex justify-between items-center"
            >
              <div>
                <p className="font-semibold text-slate-800">Report from: {report.date}</p>
                <p className="text-sm text-slate-500">Overall Concern: {report.result.overallSeverity}</p>
              </div>
              <span className="text-teal-500 font-bold">&rarr;</span>
            </div>
          ))}
          <div className="text-center pt-6">
             <button onClick={onStartNew} className="text-teal-600 font-semibold hover:underline">
                Or, Start a New Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportHistory;
