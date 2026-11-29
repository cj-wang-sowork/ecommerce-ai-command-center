import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';

interface Props {
  onBack: () => void;
}

const data = [
  { name: 'Mon', val: 400 },
  { name: 'Tue', val: 300 },
  { name: 'Wed', val: 550 },
  { name: 'Thu', val: 480 },
  { name: 'Fri', val: 690 },
  { name: 'Sat', val: 790 },
  { name: 'Sun', val: 900 },
];

export const SalesTracker: React.FC<Props> = ({ onBack }) => {
  const { t } = useLanguage();
  const { currentBrand } = useBrand();

  const products = currentBrand?.products || [];
  const heroProduct = products[0];

  return (
    <div className="h-full bg-paper flex flex-col pb-20">
      <MagazineHeader title={t('trackerTitle')} onBack={onBack} rightContent={<p className="text-[10px] font-mono text-gray-500 w-20 text-right">{t('trackerDesc')}</p>} />

      <div className="p-6 flex-1 overflow-y-auto space-y-8">
        {/* Overview */}
        <section>
            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-2 mb-4">{t('trackerOverview')}</h3>
            <div className="bg-white border-2 border-ink p-5 shadow-monocle">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <span className="text-xs text-gray-500 block mb-1">{heroProduct?.name} Series</span>
                        <span className="text-3xl font-serif font-black">6.2%</span>
                        <span className="text-xs font-bold text-green-600 ml-2">Conversion Rate</span>
                    </div>
                    <div className="text-right">
                         <div className="text-[10px] font-mono text-gray-400">Industry Avg: 3.5%</div>
                    </div>
                </div>
                <div className="h-24 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <XAxis dataKey="name" hide />
                            <Tooltip contentStyle={{backgroundColor: '#000', color: '#fff'}} />
                            <Area type="monotone" dataKey="val" stroke="#000" fill="#FDE047" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 bg-gray-50 p-3 text-xs text-gray-600 italic border-l-2 border-highlight">
                    "Your emotional storytelling is driving 77% higher conversion than industry average."
                </div>
            </div>
        </section>

        {/* Best Performers */}
        <section>
             <h3 className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-2 mb-4">{t('trackerBest')}</h3>
             <div className="space-y-3">
                 <div className="flex gap-3 bg-white p-3 border border-gray-200">
                     <div className="w-16 h-16 bg-gray-200 shrink-0">
                        <img src={heroProduct?.image} className="w-full h-full object-cover" />
                     </div>
                     <div>
                         <h4 className="font-serif font-bold text-sm">"Warmth without sacrifice"</h4>
                         <p className="text-xs text-gray-500">Posted: Nov 2</p>
                         <div className="flex items-center gap-2 mt-1">
                             <span className="text-xs font-bold bg-green-100 text-green-800 px-1">9.8% Conv.</span>
                         </div>
                     </div>
                 </div>
             </div>
        </section>
      </div>
    </div>
  );
};