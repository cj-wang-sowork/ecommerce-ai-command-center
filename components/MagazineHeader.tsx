import React from 'react';
import { ChevronLeft, Grid } from 'lucide-react';
import { useToolbox } from '../contexts/ToolboxContext';

interface MagazineHeaderProps {
  title: string;
  onBack?: () => void;
  rightContent?: React.ReactNode;
  subtitle?: string; // Optional override, defaults to Date
}

export const MagazineHeader: React.FC<MagazineHeaderProps> = ({ title, onBack, rightContent, subtitle }) => {
  const { openToolbox } = useToolbox();
  // Always use English date format for the "Magazine Issue" aesthetic
  const defaultDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  const issueText = subtitle || `ISSUE NO. ${defaultDate}`;

  return (
    <div className="bg-paper px-6 pt-6 pb-4 border-b-2 border-ink sticky top-0 z-30 transition-all">
      <div className="flex justify-between items-end">
        <div className="flex-1">
          <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-2 font-sans">
            {issueText}
          </h2>
          <div className="flex items-center gap-3">
            {onBack && (
              <button 
                onClick={onBack} 
                className="w-8 h-8 flex items-center justify-center border border-ink hover:bg-ink hover:text-paper transition-colors rounded-none shrink-0"
              >
                <ChevronLeft size={20} />
              </button>
            )}
            <h1 className="text-3xl font-serif font-black text-ink tracking-tight leading-none line-clamp-1">
              {title}
            </h1>
          </div>
        </div>
        
        {/* Standardized Right Side */}
        <div className="text-right pl-4 shrink-0 pb-0 flex items-end gap-3 h-full">
            {rightContent}
            
            {/* Divider if rightContent exists */}
            {rightContent && <div className="w-[1px] h-6 bg-gray-300 mb-2"></div>}
            
            {/* Global Toolbox Button */}
            <button 
                onClick={openToolbox} 
                className="w-10 h-10 border border-ink flex items-center justify-center hover:bg-ink hover:text-white transition-colors mb-0.5 bg-transparent"
                aria-label="Open Tools"
            >
                 <Grid size={20} />
            </button>
        </div>
      </div>
    </div>
  );
};