import React, { useState } from 'react';
import { brainstormCampaignIdeas } from '../services/geminiService';
import { MasterPersona, Campaign } from '../types';
import { Button } from './Button';
import { Lightbulb, User, ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';

interface CampaignStudioProps {
  onBack: () => void;
}

export const CampaignStudio: React.FC<CampaignStudioProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const { campaigns, addCampaign } = useBrand();
  const [view, setView] = useState<'list' | 'brainstorm'>('list');
  const [goal, setGoal] = useState('');
  const [selectedPersona, setSelectedPersona] = useState<MasterPersona | null>(null);
  const [ideas, setIdeas] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleBrainstorm = async () => {
    if (!goal || !selectedPersona) return;
    setLoading(true);
    const result = await brainstormCampaignIdeas(goal, selectedPersona, language);
    setIdeas(result);
    setLoading(false);
  };

  const handleSaveCampaign = () => {
      if (!ideas) return;
      setSaving(true);
      
      // Simulate API call
      setTimeout(() => {
          const newCampaign: Campaign = {
              id: `new_${Date.now()}`,
              title: goal.substring(0, 20) + (goal.length > 20 ? '...' : ''),
              status: 'planning',
              progress: 0,
              startDate: new Date().toLocaleDateString(),
              description: "AI Generated Strategy based on: " + selectedPersona
          };
          
          addCampaign(newCampaign);
          setSaving(false);
          setShowSuccess(true);
          
          // Navigate back after success
          setTimeout(() => {
              setShowSuccess(false);
              setView('list');
              setIdeas('');
              setGoal('');
              setSelectedPersona(null);
          }, 1500);
      }, 1000);
  };

  const personaDescriptions = {
    [MasterPersona.STEVE]: t('personaSteve'),
    [MasterPersona.SETH]: t('personaSeth'),
    [MasterPersona.YVON]: t('personaYvon')
  };

  if (view === 'list') {
    return (
      <div className="h-full bg-paper flex flex-col pb-20">
         <MagazineHeader 
          title={t('campaignsTitle')} 
          onBack={onBack}
          rightContent={
            <Button size="sm" onClick={() => setView('brainstorm')} className="px-2 py-1">
              <Lightbulb size={16} className="mr-1" /> {t('newIdea')}
            </Button>
          }
         />

        <div className="p-6 space-y-6 overflow-y-auto">
          {campaigns.map((camp, idx) => (
            <div key={camp.id} className="bg-white border-2 border-ink p-0 relative shadow-monocle group cursor-pointer hover:-translate-y-1 transition-transform mb-6">
                {idx === 0 && <div className="absolute -left-2 top-4 w-1 h-8 bg-highlight"></div>}
                <div className="bg-ink text-paper p-3 flex justify-between items-center">
                <span className="font-mono text-xs uppercase tracking-widest">
                    {camp.status === 'active' ? t('inProgress') : t('draft')}
                </span>
                <div className={`w-2 h-2 rounded-full ${camp.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                </div>
                <div className="p-5">
                <h3 className="font-serif font-bold text-2xl mb-1">{camp.title}</h3>
                <p className="text-xs font-mono text-gray-500 mb-2 border-b border-gray-200 pb-4">Start: {camp.startDate}</p>
                <p className="text-sm font-serif text-gray-600 mb-6 line-clamp-2">{camp.description}</p>
                
                <div className="flex justify-between items-end">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase font-bold text-gray-400">Completion</span>
                        <span className="font-mono font-bold text-xl">{camp.progress}%</span>
                    </div>
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </div>
                </div>
            </div>
          ))}

          {campaigns.length === 0 && (
             <div className="text-center py-12 border-2 border-dashed border-gray-300">
                <p className="text-gray-400 font-serif mb-4">No campaigns yet.</p>
                <Button size="sm" onClick={() => setView('brainstorm')}>Start Planning</Button>
             </div>
          )}
        </div>
      </div>
    );
  }

  // Brainstorm View
  return (
    <div className="h-full bg-paper flex flex-col pb-20 relative">
      <MagazineHeader title={t('aiBrainstorm')} onBack={() => setView('list')} />
      
      {/* Success Overlay */}
      {showSuccess && (
          <div className="absolute inset-0 z-50 bg-ink/80 flex items-center justify-center backdrop-blur-sm animate-fade-in">
              <div className="bg-paper p-8 text-center shadow-2xl border-2 border-highlight transform scale-110 transition-transform">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="text-white" size={32} strokeWidth={4} />
                  </div>
                  <h2 className="font-serif font-bold text-2xl mb-1">Saved!</h2>
                  <p className="font-mono text-xs text-gray-500 uppercase">Redirecting to War Room...</p>
              </div>
          </div>
      )}

      <div className="p-6 flex-1 overflow-y-auto space-y-8">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-3">{t('goalLabel')}</label>
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder={t('goalPlaceholder')}
            className="w-full p-4 bg-white border border-gray-300 focus:border-ink outline-none h-32 resize-none font-serif text-lg leading-relaxed shadow-inner"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-3">{t('masterLabel')}</label>
          <div className="space-y-3">
            {[MasterPersona.STEVE, MasterPersona.SETH, MasterPersona.YVON].map((persona) => (
              <button
                key={persona}
                onClick={() => setSelectedPersona(persona)}
                className={`w-full p-4 border text-left flex items-center gap-4 transition-all ${
                  selectedPersona === persona
                    ? 'border-ink bg-ink text-paper shadow-monocle-sm'
                    : 'border-gray-300 bg-white hover:border-gray-400'
                }`}
              >
                <div className={`w-10 h-10 flex items-center justify-center border ${
                  selectedPersona === persona ? 'border-paper text-paper' : 'border-ink text-ink'
                }`}>
                  <User size={20} />
                </div>
                <div>
                  <span className="block font-serif font-bold text-base">{persona}</span>
                  <span className={`text-xs font-mono ${selectedPersona === persona ? 'text-gray-400' : 'text-gray-500'}`}>
                    {personaDescriptions[persona]}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {ideas && (
           <div className="bg-white p-6 border-2 border-ink shadow-monocle animate-fade-in relative mt-4">
              <div className="absolute -top-3 left-4 bg-highlight px-3 py-1 border border-ink transform -rotate-2">
                 <span className="font-bold text-xs uppercase">{t('topIdeas')}</span>
              </div>
              <div className="text-sm font-serif text-ink space-y-4 whitespace-pre-wrap leading-relaxed mt-2">
                 {ideas}
              </div>
           </div>
        )}
      </div>

      <div className="p-6 border-t border-ink bg-paper sticky bottom-0 z-20">
        {!ideas ? (
           <Button 
            fullWidth 
            onClick={handleBrainstorm} 
            disabled={!goal || !selectedPersona || loading}
            size="lg"
          >
            {loading ? t('consulting') : t('startBrainstorm')}
          </Button>
        ) : (
           <div className="flex gap-4">
              <Button variant="outline" onClick={() => setIdeas('')} className="flex-1">{t('retry')}</Button>
              <Button 
                fullWidth 
                className="flex-[2] bg-ink text-white hover:bg-black"
                onClick={handleSaveCampaign}
                disabled={saving}
              >
                {saving ? 'Saving...' : t('saveCampaign')}
              </Button>
           </div>
        )}
      </div>
    </div>
  );
};