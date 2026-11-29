import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppView, Mission } from '../types';
import { Fingerprint, Globe, PenTool } from 'lucide-react';

interface OnboardingContextType {
  missions: Mission[];
  currentMission: Mission | undefined;
  completeMission: (id: string) => void;
  isOnboardingComplete: boolean;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const OnboardingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [missions, setMissions] = useState<Mission[]>([
    {
      id: 'strategy_dna',
      titleKey: 'missionTitle1',
      descKey: 'missionDesc1',
      xp: 500,
      isCompleted: false,
      actionView: AppView.UNIQUE_SELLING_LAB,
      icon: Fingerprint
    },
    {
      id: 'data_sync',
      titleKey: 'missionTitle2',
      descKey: 'missionDesc2',
      xp: 300,
      isCompleted: false,
      actionView: AppView.BRAND_SYNC,
      icon: Globe
    },
    {
      id: 'first_post',
      titleKey: 'missionTitle3',
      descKey: 'missionDesc3',
      xp: 1000,
      isCompleted: false,
      actionView: AppView.QUICK_POST,
      icon: PenTool
    }
  ]);

  const currentMission = missions.find(m => !m.isCompleted);
  const isOnboardingComplete = missions.every(m => m.isCompleted);

  const completeMission = (id: string) => {
    setMissions(prev => prev.map(m => m.id === id ? { ...m, isCompleted: true } : m));
  };

  return (
    <OnboardingContext.Provider value={{ missions, currentMission, completeMission, isOnboardingComplete }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
};