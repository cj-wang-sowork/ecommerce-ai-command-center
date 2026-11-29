import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Globe, ShoppingBag, Check, AlertTriangle, ArrowRight, Link } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';
import { useOnboarding } from '../contexts/OnboardingContext';

interface Props {
  onBack: () => void;
}

export const BrandSync: React.FC<Props> = ({ onBack }) => {
  const { t } = useLanguage();
  const { completeMission } = useOnboarding();
  const [scanning, setScanning] = useState(true);
  const [isLinked, setIsLinked] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setScanning(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleConfirmLink = () => {
    setIsLinked(true);
    completeMission('data_sync'); // Mission Complete!
  };

  return (
    <div className="h-full bg-paper flex flex-col pb-20">
      <MagazineHeader title={t('syncTitle')} onBack={onBack} rightContent={<p className="text-[10px] font-mono text-gray-500 w-20 text-right">{t('syncDesc')}</p>} />

      <div className="p-6 flex-1 overflow-y-auto">
        {scanning ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 border-4 border-ink border-t-transparent rounded-full animate-spin mb-4"></div>
                <h2 className="font-serif font-bold text-xl mb-2">{t('syncScanning')}</h2>
                <p className="text-xs font-mono text-gray-500">Checking Website, Shopee, Instagram...</p>
            </div>
        ) : isLinked ? (
            // Success State
            <div className="flex flex-col items-center justify-center h-64 text-center animate-fade-in">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white mb-4">
                    <Check size={32} />
                </div>
                <h2 className="font-serif font-bold text-xl mb-2">{t('syncSuccess')}</h2>
                <p className="text-xs font-mono text-gray-500 mb-8">{t('syncSuccessDesc')}</p>
                <Button variant="outline" onClick={onBack}>Return to HQ</Button>
            </div>
        ) : (
            // Scan Result & Action
            <div className="space-y-6 animate-fade-in">
                <div className="bg-red-50 border border-red-200 p-4 flex items-start gap-3">
                    <AlertTriangle className="text-red-500 shrink-0" />
                    <div>
                        <h3 className="font-bold text-red-700 text-sm mb-1">{t('syncIssue')}</h3>
                        <p className="text-xs text-red-600">3 channels have conflicting brand messages.</p>
                    </div>
                </div>

                {/* Channel 1: Website */}
                <div className="bg-white border border-ink p-5 shadow-monocle-sm">
                    <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-2">
                        <Globe size={16} />
                        <span className="font-bold text-sm">Website: About Us</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="bg-gray-50 p-3 text-xs text-gray-500 line-through">
                            "We provide high CP value clothes..."
                        </div>
                        <div className="flex justify-center">
                            <ArrowRight className="text-gray-400 rotate-90" size={16} />
                        </div>
                        <div className="bg-highlight/20 border border-highlight p-3 text-sm font-serif text-ink">
                            "Warmth shouldn't cost the Earth. Every scarf is a story of rebirth..."
                        </div>
                    </div>
                </div>

                 {/* Channel 2: Shopee */}
                 <div className="bg-white border border-gray-300 p-5 opacity-70">
                    <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-2">
                        <ShoppingBag size={16} />
                        <span className="font-bold text-sm">Shopee Profile</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600 text-sm font-bold">
                        <Check size={16} /> Synced
                    </div>
                </div>

                <Button fullWidth size="lg" className="flex items-center justify-center gap-2 mt-4" onClick={handleConfirmLink}>
                    <Link size={18} /> {t('syncConfirm')}
                </Button>
            </div>
        )}
      </div>
    </div>
  );
};