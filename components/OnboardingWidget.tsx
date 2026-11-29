import React from 'react';
import { useOnboarding } from '../contexts/OnboardingContext';
import { useLanguage } from '../contexts/LanguageContext';
import { AppView } from '../types';
import { Button } from './Button';
import { ArrowRight, Trophy } from 'lucide-react';

interface Props {
  onNavigate: (view: AppView) => void;
}

export const OnboardingWidget: React.FC<Props> = ({ onNavigate }) => {
  const { currentMission, isOnboardingComplete, missions } = useOnboarding();
  const { t } = useLanguage();

  if (isOnboardingComplete) return null;
  if (!currentMission) return null;

  const completedCount = missions.filter(m => m.isCompleted).length;
  const totalCount = missions.length;
  const progress = (completedCount / totalCount) * 100;
  const MissionIcon = currentMission.icon;

  return (
    <section className="mb-6 relative">
        <div className="flex justify-between items-end mb-2 px-1">
             <h3 className="text-xs font-bold uppercase tracking-widest text-ink">{t('onboardingProgress')}</h3>
             <span className="font-mono text-xs text-gray-500">{completedCount} / {totalCount}</span>
        </div>
        <div className="w-full h-1 bg-gray-200 mb-4">
             <div className="h-full bg-highlight transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="bg-ink text-paper p-6 shadow-monocle relative overflow-hidden group cursor-pointer" onClick={() => onNavigate(currentMission.actionView)}>
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <Trophy size={64} />
            </div>
            
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div className="bg-highlight text-ink px-2 py-1 text-[10px] font-bold uppercase tracking-wider border border-white">
                        Current Mission
                    </div>
                    <div className="flex items-center gap-1 text-highlight font-mono text-xs">
                        + {currentMission.xp} XP
                    </div>
                </div>

                <h2 className="font-serif font-bold text-xl mb-2">{t(currentMission.titleKey as any)}</h2>
                <p className="font-sans text-sm text-gray-300 mb-6 leading-relaxed max-w-[90%]">
                    {t(currentMission.descKey as any)}
                </p>

                <Button size="sm" variant="outline" className="!bg-transparent !text-white !border-white hover:!bg-white hover:!text-ink flex items-center gap-2">
                    Start Mission <ArrowRight size={14} />
                </Button>
            </div>
        </div>
    </section>
  );
};