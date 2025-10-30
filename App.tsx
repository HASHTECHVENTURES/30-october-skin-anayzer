import React, { useState, useEffect } from 'react';
import { Page, UserData, AnalysisResult, Report } from './types';
import Questionnaire from './components/Questionnaire';
import PhotoCapture from './components/PhotoCapture';
import AnalysisLoader from './components/AnalysisLoader';
import Results from './components/Results';
import ReportHistory from './components/ReportHistory';
import { Welcome } from './components/Welcome';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>(Page.Welcome);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [faceImages, setFaceImages] = useState<string[]>([]);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [viewingReport, setViewingReport] = useState<Report | null>(null);

  useEffect(() => {
    try {
      const storedReports = localStorage.getItem('skinAnalysisReports');
      if (storedReports) {
        setReports(JSON.parse(storedReports));
      }
    } catch (error) {
      console.error("Failed to parse reports from localStorage", error);
      localStorage.removeItem('skinAnalysisReports');
    }
  }, []);

  const handleStart = () => {
    setPage(Page.Questionnaire);
  };
  
  const handleQuestionnaireSubmit = (data: UserData) => {
    setUserData(data);
    setPage(Page.PhotoCapture);
  };

  const handlePhotoCaptureComplete = (images: string[]) => {
    setFaceImages(images);
    setPage(Page.Analysis);
  };

  const handleAnalysisComplete = (result: AnalysisResult) => {
    if (userData) {
      const newReport: Report = {
        id: new Date().toISOString(),
        date: new Date().toLocaleString(),
        userData,
        result,
        faceImages,
      };
      const updatedReports = [newReport, ...reports];
      setReports(updatedReports);
      localStorage.setItem('skinAnalysisReports', JSON.stringify(updatedReports));
      setAnalysisResult(result);
      setViewingReport(newReport);
    }
    setPage(Page.Results);
  };

  const handleStartNew = () => {
    setUserData(null);
    setFaceImages([]);
    setAnalysisResult(null);
    setViewingReport(null);
    setPage(Page.Welcome);
  };

  const handleViewHistory = () => {
    setPage(Page.History);
  };
    
  const handleViewReport = (report: Report) => {
    setViewingReport(report);
    setPage(Page.Results);
  };

  const handleBackToHistory = () => {
    setViewingReport(null);
    setPage(Page.History);
  };

  const renderPage = () => {
    switch (page) {
      case Page.Welcome:
        return <Welcome onStart={handleStart} onViewHistory={handleViewHistory} hasHistory={reports.length > 0} />;
      case Page.Questionnaire:
        return <Questionnaire onSubmit={handleQuestionnaireSubmit} />;
      case Page.PhotoCapture:
        return <PhotoCapture onComplete={handlePhotoCaptureComplete} />;
      case Page.Analysis:
        if (!userData || faceImages.length < 3) return <div>Error: Missing data for analysis.</div>;
        return <AnalysisLoader userData={userData} faceImages={faceImages} onComplete={handleAnalysisComplete} />;
      case Page.Results:
        if (!viewingReport) return <div>Error: No report to display.</div>;
        return <Results report={viewingReport} onStartNew={handleStartNew} onBackToHistory={reports.length > 1 ? handleBackToHistory : undefined} />;
      case Page.History:
        return <ReportHistory reports={reports} onViewReport={handleViewReport} onStartNew={handleStartNew} />;
      default:
        return <Welcome onStart={handleStart} onViewHistory={handleViewHistory} hasHistory={reports.length > 0} />;
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {renderPage()}
      </div>
    </main>
  );
};

export default App;