import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, DollarSign } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';

interface BrandInsightsProps {
  onBack: () => void;
}

const data = [
  { name: 'Mon', sales: 4000, reach: 2400 },
  { name: 'Tue', sales: 3000, reach: 1398 },
  { name: 'Wed', sales: 2000, reach: 9800 },
  { name: 'Thu', sales: 2780, reach: 3908 },
  { name: 'Fri', sales: 1890, reach: 4800 },
  { name: 'Sat', sales: 2390, reach: 3800 },
  { name: 'Sun', sales: 3490, reach: 4300 },
];

export const BrandInsights: React.FC<BrandInsightsProps> = ({ onBack }) => {
  const { t } = useLanguage();
  return (
    <div className="h-full bg-paper flex flex-col pb-20">
      <MagazineHeader title={t('brandInsights')} onBack={onBack} />

      <div className="p-6 space-y-8 overflow-y-auto">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-5 bg-white border border-ink shadow-monocle-sm">
            <div className="flex items-center justify-between text-gray-500 mb-2">
              <span className="text-xs font-bold uppercase tracking-widest">{t('sales')}</span>
              <DollarSign size={14} />
            </div>
            <p className="text-3xl font-serif font-black text-ink">$12.4k</p>
            <p className="text-xs font-mono text-gray-500 mt-2 border-t border-gray-100 pt-2 flex items-center gap-1">
               <span className="text-green-600 font-bold">+12%</span> {t('vsLastWeek')}
            </p>
          </div>
          <div className="p-5 bg-white border border-ink shadow-monocle-sm">
            <div className="flex items-center justify-between text-gray-500 mb-2">
              <span className="text-xs font-bold uppercase tracking-widest">{t('reach')}</span>
              <Users size={14} />
            </div>
            <p className="text-3xl font-serif font-black text-ink">45.2k</p>
            <p className="text-xs font-mono text-gray-500 mt-2 border-t border-gray-100 pt-2 flex items-center gap-1">
               <span className="text-red-600 font-bold">-2%</span> {t('vsLastWeek')}
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white border-2 border-ink p-5 shadow-monocle">
          <h3 className="font-serif font-bold text-lg mb-6">{t('performanceTrend')}</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                <XAxis dataKey="name" tick={{fontSize: 10, fontFamily: 'monospace'}} axisLine={false} tickLine={false} dy={10} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{backgroundColor: '#1C1917', color: '#F9F8F4', border: 'none', borderRadius: '0', fontFamily: 'monospace', fontSize: '12px'}}
                  itemStyle={{color: '#F9F8F4'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#1C1917" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};