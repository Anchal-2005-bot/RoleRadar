import { create } from 'zustand';

interface AnalysisState {
  resumeText: string | null;
  jobDescription: string | null;
  currentStep: number;
  isAnalyzing: boolean;
  analysisResults: any | null;
  
  setResumeText: (text: string) => void;
  setJobDescription: (text: string) => void;
  setCurrentStep: (step: number) => void;
  setIsAnalyzing: (analyzing: boolean) => void;
  setAnalysisResults: (results: any) => void;
  reset: () => void;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  resumeText: null,
  jobDescription: null,
  currentStep: 1, // 1: Upload, 2: Job Desc, 3: Launch
  isAnalyzing: false,
  analysisResults: null,
  
  setResumeText: (text) => set({ resumeText: text }),
  setJobDescription: (text) => set({ jobDescription: text }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setIsAnalyzing: (analyzing) => set({ isAnalyzing: analyzing }),
  setAnalysisResults: (results) => set({ analysisResults: results }),
  reset: () => set({
    resumeText: null,
    jobDescription: null,
    currentStep: 1,
    isAnalyzing: false,
    analysisResults: null
  })
}));
