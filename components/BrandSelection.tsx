import React from 'react';
import { useBrand } from '../contexts/BrandContext';
import { MagazineHeader } from './MagazineHeader';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const BrandSelection: React.FC = () => {
  const { selectBrand, availableBrands } = useBrand();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-paper pb-10">
      <MagazineHeader title="Select Brand" />
      
      <div className="p-6">
        <h2 className="font-serif font-black text-3xl mb-2">Welcome, Director.</h2>
        <p className="font-sans text-gray-500 mb-8">Choose a brand to access its command center.</p>
        
        <div className="space-y-6">
          {availableBrands.map((brand) => (
            <div 
              key={brand.id}
              onClick={() => selectBrand(brand.id)}
              className="bg-white border-2 border-ink p-6 shadow-monocle cursor-pointer group hover:-translate-y-1 transition-transform relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 ${brand.brandColor} rounded-bl-full -mr-4 -mt-4 z-0 opacity-50`}></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                   <div className="w-12 h-12 border border-ink bg-white flex items-center justify-center text-2xl shadow-sm">
                      {brand.logo}
                   </div>
                   <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight />
                   </div>
                </div>
                
                <h3 className="font-serif font-bold text-xl mb-1">{brand.namezh} <span className="text-sm font-sans font-normal text-gray-500">{brand.name}</span></h3>
                <span className="inline-block px-2 py-0.5 border border-gray-300 text-[10px] uppercase tracking-wide font-mono text-gray-500 mb-3">
                  {brand.category}
                </span>
                
                <p className="text-sm text-gray-600 font-serif leading-relaxed line-clamp-2">
                  {brand.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400">SoWork Go • Beta v0.9</p>
        </div>
      </div>
    </div>
  );
};