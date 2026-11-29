import React from 'react';
import { Settings, Globe, Palette, Upload, Type, Fingerprint, ChevronDown } from 'lucide-react';
import { Button } from './Button';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';

interface ProfileProps {
  onBack: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ onBack }) => {
  const { t, language, setLanguage } = useLanguage();
  const { currentBrand } = useBrand();

  const toggleLanguage = () => {
    setLanguage(language === 'zh-TW' ? 'en' : 'zh-TW');
  };

  return (
    <div className="h-full bg-paper flex flex-col pb-20">
      <MagazineHeader 
        title="Alex Chen" 
        onBack={onBack}
        rightContent={
          <div className="flex gap-2">
            <button onClick={toggleLanguage} className="p-1.5 border border-ink hover:bg-ink hover:text-paper transition-colors rounded-none">
              <Globe size={16} />
            </button>
            <button className="p-1.5 border border-ink hover:bg-ink hover:text-paper transition-colors rounded-none">
              <Settings size={16} />
            </button>
          </div>
        }
      />

      <div className="p-6 overflow-y-auto">
         {/* Level Card */}
         <div className="bg-white border-2 border-ink p-4 shadow-monocle flex flex-col items-start mb-8 relative">
            <div className="absolute top-0 right-0 bg-highlight text-ink text-[10px] font-bold px-2 py-1 uppercase tracking-wider border-l border-b border-ink">
              {t('brandArchitect')}
            </div>
            <div className="w-full flex justify-between items-end">
              <div>
                <span className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">{t('level')} 12</span>
                <span className="font-serif font-bold text-xl">1,850 <span className="text-sm font-normal text-gray-500">{t('pts')}</span></span>
              </div>
              <div className="text-right flex-1 ml-6">
                <div className="w-full h-2 bg-gray-200 mb-1 border border-ink/10">
                    <div className="h-full bg-ink w-[85%]"></div>
                </div>
                <span className="text-[10px] font-mono text-gray-400">150 {t('toNextLevel')}</span>
              </div>
            </div>
         </div>

        {/* Brand DNA Section - New! */}
        {currentBrand?.brandStrategy && (
            <section className="mb-8 animate-fade-in">
                <h3 className="font-bold text-xs uppercase tracking-widest border-b border-gray-300 pb-2 mb-4 flex items-center gap-2">
                    <Fingerprint size={14} /> {t('brandDNA')}
                </h3>
                <div className="bg-ink text-paper p-6 relative shadow-monocle-sm">
                    <div className="absolute -top-2 left-6 bg-highlight text-ink text-[10px] font-bold px-2 py-0.5 border border-ink">
                        EST. {currentBrand.brandStrategy.dateEstablished}
                    </div>
                    
                    <h4 className="font-serif font-bold text-xl mb-3 text-highlight leading-tight">
                        {currentBrand.brandStrategy.title}
                    </h4>
                    
                    <div className="text-sm font-serif opacity-90 leading-relaxed whitespace-pre-wrap line-clamp-4 relative">
                        {currentBrand.brandStrategy.content}
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-ink to-transparent"></div>
                    </div>
                    
                    <Button size="sm" variant="outline" fullWidth className="mt-4 !bg-transparent !border-paper !text-paper hover:!bg-paper hover:!text-ink">
                        {t('viewStrategy')}
                    </Button>
                </div>
            </section>
        )}

        {/* Visual Identity Section */}
        {currentBrand && (
            <section className="mb-8">
                <h3 className="font-bold text-xs uppercase tracking-widest border-b border-gray-300 pb-2 mb-4">{t('visualIdentity')}</h3>
                <div className="bg-white border border-ink p-5 shadow-monocle-sm space-y-4">
                    <p className="text-xs text-gray-500 mb-2">{t('visualDesc')}</p>
                    
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 border border-dashed border-gray-400 flex flex-col items-center justify-center text-gray-400 bg-gray-50 cursor-pointer hover:bg-gray-100">
                             <span className="text-2xl">{currentBrand.logo}</span>
                        </div>
                        <div className="flex-1">
                             <Button size="sm" variant="outline" fullWidth className="flex gap-2 items-center justify-center">
                                <Upload size={14} /> {t('uploadLogo')}
                             </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="border border-gray-200 p-3">
                            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-2">{t('colorPalette')}</span>
                            <div className="flex gap-2">
                                <div className="w-8 h-8 border border-gray-300" style={{ backgroundColor: currentBrand.visualIdentity.primaryColor }}></div>
                                <div className="w-8 h-8 border border-gray-300" style={{ backgroundColor: currentBrand.visualIdentity.secondaryColor }}></div>
                            </div>
                        </div>
                        <div className="border border-gray-200 p-3">
                            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-2">{t('styleKeywords')}</span>
                            <div className="text-xs font-serif leading-tight">
                                {currentBrand.visualIdentity.styleKeywords.slice(0, 3).join(', ')}...
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        )}

         {/* Daily Tasks */}
         <section className="mb-8">
            <h3 className="font-bold text-xs uppercase tracking-widest border-b border-gray-300 pb-2 mb-4">{t('dailyQuests')}</h3>
            <div className="space-y-3">
               {[
                 { label: t('questLogin'), pts: '+10', done: true },
                 { label: t('questPost'), pts: '+50', done: false },
                 { label: t('questReply'), pts: '+20', done: false }
               ].map((task, idx) => (
                 <div key={idx} className={`flex items-center justify-between p-3 border ${task.done ? 'border-gray-200 bg-gray-50 opacity-60' : 'border-ink bg-white'}`}>
                    <div className="flex items-center gap-3">
                       <div className={`w-4 h-4 border border-ink flex items-center justify-center ${task.done ? 'bg-ink' : ''}`}>
                          {task.done && <span className="text-white text-[10px]">✓</span>}
                       </div>
                       <span className={`font-serif text-sm ${task.done ? 'line-through' : ''}`}>{task.label}</span>
                    </div>
                    <span className="font-mono text-xs font-bold">{task.pts}</span>
                 </div>
               ))}
            </div>
         </section>

         {/* Badges */}
         <section className="mb-8">
            <div className="flex justify-between items-end border-b border-gray-300 pb-2 mb-4">
               <h3 className="font-bold text-xs uppercase tracking-widest">{t('badges')}</h3>
               <span className="font-mono text-xs text-gray-400">12 / 30</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
               {['🏆', '✍️', '🔥', '🎯', '🚀'].map((emoji, i) => (
                 <div key={i} className={`flex-shrink-0 w-14 h-14 border flex items-center justify-center text-2xl ${i < 3 ? 'border-ink bg-highlight' : 'border-gray-200 bg-gray-50 grayscale opacity-50'}`}>
                    {emoji}
                 </div>
               ))}
            </div>
         </section>
         
         <Button variant="outline" fullWidth className="!text-red-600 !border-red-200 hover:!bg-red-50 hover:!border-red-600 mt-4">
            {t('logOut')}
         </Button>
      </div>
    </div>
  );
};