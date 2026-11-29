import React, { useState } from 'react';
import { Button } from './Button';
import { Plus, RefreshCw, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Product } from '../types';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';

interface Props {
  onBack: () => void;
}

export const ProductHub: React.FC<Props> = ({ onBack }) => {
  const { t } = useLanguage();
  const { currentBrand } = useBrand();
  const [importing, setImporting] = useState(false);
  
  // Use brand products if available, fallback to mock state
  const [products, setProducts] = useState<Product[]>(currentBrand?.products || []);

  const handleImport = () => {
    setImporting(true);
    setTimeout(() => {
        setImporting(false);
        setProducts(prev => [
            { id: 'new1', name: 'New Arrival Item', image: 'https://picsum.photos/100/100?random=9', lastPosted: 'Never', trend: 'neutral', price: '$99', stock: 10, usp: 'New' },
            ...prev
        ])
    }, 2000);
  }

  return (
    <div className="h-full bg-paper flex flex-col pb-20">
      <MagazineHeader 
        title={t('hubTitle')} 
        onBack={onBack} 
        rightContent={
          <Button size="sm" onClick={handleImport} disabled={importing} className="px-2 py-1">
            {importing ? <RefreshCw size={16} className="animate-spin" /> : <Plus size={16} />}
          </Button>
        }
      />

      <div className="p-6 flex-1 overflow-y-auto">
        {importing && (
            <div className="bg-highlight border border-ink p-4 mb-4 flex items-center gap-3 animate-pulse">
                <RefreshCw className="animate-spin" size={20} />
                <span className="font-mono text-xs font-bold uppercase">{t('analyzingProducts')}</span>
            </div>
        )}

        <div className="space-y-4">
            {products.map(p => (
                <div key={p.id} className="bg-white border border-gray-200 p-4 flex gap-4 hover:border-ink hover:shadow-monocle-sm transition-all group">
                    <div className="w-20 h-20 bg-gray-100 border border-gray-200 relative shrink-0">
                         <img src={p.image} className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <h3 className="font-serif font-bold text-lg leading-tight mb-1">{p.name}</h3>
                            <span className="font-mono text-xs font-bold">{p.price}</span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                             <span className="text-[10px] uppercase tracking-wide text-gray-500 bg-gray-100 px-1">Stock: {p.stock}</span>
                             <span className="text-[10px] uppercase tracking-wide text-white bg-ink px-1">{p.usp}</span>
                        </div>
                        {p.stock && p.stock < 20 && (
                            <p className="text-xs text-red-500 font-bold flex items-center gap-1">
                                <AlertCircle size={12} /> Low Stock
                            </p>
                        )}
                        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity flex justify-end">
                            <button className="text-xs font-bold underline hover:text-gray-600">CREATE CONTENT</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};