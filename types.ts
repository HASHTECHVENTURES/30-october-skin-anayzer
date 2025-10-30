export enum Page {
  Welcome,
  Questionnaire,
  PhotoCapture,
  Analysis,
  Results,
  History,
}

export interface UserData {
  name: string;
  age: string;
  gender: string;
  country: string;
  city: string;
  state: string;
  profession: string;
  workingTime: string;
  acUsage: string;
  smoking: string;
  waterQuality: string;
}

export interface AnalysisParameter {
  category: string;
  rating: number;
  severity: 'Mild' | 'Medium' | 'Severe' | 'N/A';
  description: string;
}

export interface AnalysisResult {
  summary: string;
  overallSeverity: 'Mild' | 'Medium' | 'Severe';
  parameters: AnalysisParameter[];
  routine: {
    morning: string[];
    evening: string[];
  };
}

export interface Report {
  id: string;
  date: string;
  userData: UserData;
  result: AnalysisResult;
  faceImages: string[];
}
