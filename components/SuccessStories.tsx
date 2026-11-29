import React, { useState } from 'react';
import { Button } from './Button';
import { ChevronLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';

interface Props {
  onBack: () => void;
}

export const SuccessStories: React.FC<Props> = ({ onBack }) => {
  const { t } = useLanguage();
  const [selectedStory, setSelectedStory] = useState<number | null>(null);

  return (
    <div className="h-full bg-paper flex flex-col pb-20 relative">
      <MagazineHeader title={t('storiesTitle')} onBack={onBack} rightContent={<p className="text-[10px] font-mono text-gray-500 w-20 text-right">{t('storiesDesc')}</p>} />

      <div className="p-6 flex-1 overflow-y-auto space-y-6">
        {/* Card 1 */}
        <div onClick={() => setSelectedStory(1)} className="bg-white border-2 border-ink shadow-monocle cursor-pointer group hover:-translate-y-1 transition-transform">
            <div className="h-40 bg-gray-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-ink/50 flex items-center justify-center">
                    <h3 className="text-paper font-serif font-black text-2xl tracking-widest uppercase">Patagonia</h3>
                </div>
            </div>
            <div className="p-5">
                <span className="text-[10px] font-bold bg-highlight px-2 py-1 uppercase border border-ink mb-3 inline-block">Sustainability</span>
                <h4 className="font-serif font-bold text-lg mb-2">"Don't Buy This Jacket"</h4>
                <p className="text-xs text-gray-500 line-clamp-2">How anti-consumerism marketing built the most loyal customer base in the world.</p>
            </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-gray-300 p-0 cursor-pointer opacity-70">
            <div className="h-40 bg-gray-200 relative">
                 <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold">AESOP</div>
            </div>
             <div className="p-5">
                <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-2 py-1 uppercase mb-3 inline-block">Experience</span>
                <h4 className="font-serif font-bold text-lg mb-2">The Philosophy of Quiet</h4>
            </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedStory && (
          <div className="absolute inset-0 z-50 bg-paper animate-slide-up overflow-y-auto">
              <div className="h-64 bg-ink relative">
                  <button onClick={() => setSelectedStory(null)} className="absolute top-6 left-6 w-10 h-10 bg-white/10 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/20">
                      <ChevronLeft size={24} />
                  </button>
                  <div className="absolute bottom-6 left-6 text-white">
                      <h1 className="text-4xl font-serif font-black mb-2">Patagonia</h1>
                      <p className="font-mono text-xs uppercase tracking-widest text-highlight">{t('storiesCase')}</p>
                  </div>
              </div>
              <div className="p-8 pb-20">
                  <h2 className="font-bold text-xl mb-4 border-l-4 border-highlight pl-4">The Problem</h2>
                  <p className="font-serif text-gray-700 leading-relaxed mb-8">
                      In a market flooded with cheap, disposable outdoor gear, how do you justify premium pricing without sounding elitist?
                  </p>

                  <h2 className="font-bold text-xl mb-4 border-l-4 border-highlight pl-4">The Solution</h2>
                  <p className="font-serif text-gray-700 leading-relaxed mb-8">
                      Radical transparency. They redefined the enemy not as "other brands", but as "mindless consumption". By telling people NOT to buy their products unless necessary, they established ultimate trust.
                  </p>

                  <div className="bg-ink text-paper p-6 shadow-monocle mb-8">
                      <h3 className="font-bold text-highlight text-sm uppercase mb-4">{t('storiesLearn')}</h3>
                      <ul className="space-y-4 text-sm font-serif">
                          <li className="flex gap-3">
                              <span className="text-highlight font-bold">01</span>
                              <span>Don't be afraid to alienate non-ideal customers.</span>
                          </li>
                          <li className="flex gap-3">
                              <span className="text-highlight font-bold">02</span>
                              <span>Offer services (repair) that reinforce your values.</span>
                          </li>
                          <li className="flex gap-3">
                              <span className="text-highlight font-bold">03</span>
                              <span>Turn customers into activists.</span>
                          </li>
                      </ul>
                  </div>

                  <Button fullWidth size="lg">Apply to My Strategy</Button>
              </div>
          </div>
      )}
    </div>
  );
};