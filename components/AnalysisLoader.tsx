
import React, { useEffect, useState } from 'react';
import { UserData, AnalysisResult } from '../types';
import { analyzeSkin } from '../services/geminiService';
import { ANALYSIS_TIPS } from '../constants';
import { FaceIcon } from './icons/Icons';

interface AnalysisLoaderProps {
  userData: UserData;
  faceImages: string[];
  onComplete: (result: AnalysisResult) => void;
}

const AnalysisLoader: React.FC<AnalysisLoaderProps> = ({ userData, faceImages, onComplete }) => {
  const [currentTip, setCurrentTip] = useState(ANALYSIS_TIPS[0]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setCurrentTip(prevTip => {
        const currentIndex = ANALYSIS_TIPS.indexOf(prevTip);
        const nextIndex = (currentIndex + 1) % ANALYSIS_TIPS.length;
        return ANALYSIS_TIPS[nextIndex];
      });
    }, 4000);

    const performAnalysis = async () => {
      try {
        const result = await analyzeSkin(userData, faceImages);
        onComplete(result);
      } catch (e) {
        if (e instanceof Error) {
            setError(e.message);
        } else {
            setError("An unknown error occurred during analysis.");
        }
      }
    };

    performAnalysis();
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
    return () => clearInterval(tipInterval);
  }, []);

  if (error) {
      return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
              <h2 className="text-2xl font-bold text-red-600 mb-4">Analysis Failed</h2>
              <p className="text-slate-600 mb-6">{error}</p>
              <button onClick={() => window.location.reload()} className="bg-teal-500 text-white font-bold py-2 px-6 rounded-full">
                  Try Again
              </button>
          </div>
      );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
      <div className="relative">
        <FaceIcon className="w-32 h-32 text-teal-500 animate-pulse" />
        <div className="absolute inset-0 border-4 border-teal-200 rounded-full animate-spin-slow"></div>
        <div className="absolute inset-2 border-2 border-teal-300 rounded-full animate-spin-slow-reverse"></div>
      </div>
      <h2 className="text-3xl font-bold text-slate-800 mt-8 mb-4">
        AI is analyzing your skin...
      </h2>
      <p className="max-w-md text-lg text-slate-600 transition-opacity duration-500">
        {currentTip}
      </p>
    </div>
  );
};

export default AnalysisLoader;
