import React from 'react';
import { Layout as LayoutIcon, PenTool, TrendingUp, User, MessageSquare, X, Zap, ShoppingBag, Globe, BarChart3, BookOpen, ArrowUpRight } from 'lucide-react';
import { AppView } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useToolbox } from '../contexts/ToolboxContext';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  const { t } = useLanguage();
  const { isToolboxOpen, closeToolbox } = useToolbox();

  const tools = [
    { id: 'lab', label: t('labTitle'), desc: t('labDesc'), icon: Zap, view: AppView.UNIQUE_SELLING_LAB, color: 'bg-yellow-100' },
    { id: 'hub', label: t('hubTitle'), desc: t('hubDesc'), icon: ShoppingBag, view: AppView.PRODUCT_HUB, color: 'bg-blue-100' },
    { id: 'sync', label: t('syncTitle'), desc: t('syncDesc'), icon: Globe, view: AppView.BRAND_SYNC, color: 'bg-green-100' },
    { id: 'track', label: t('trackerTitle'), desc: t('trackerDesc'), icon: BarChart3, view: AppView.SALES_TRACKER, color: 'bg-purple-100' },
    { id: 'story', label: t('storiesTitle'), desc: t('storiesDesc'), icon: BookOpen, view: AppView.SUCCESS_STORIES, color: 'bg-pink-100' },
  ];

  const handleToolClick = (view: AppView) => {
    onNavigate(view);
    closeToolbox();
  };

  const NavItem = ({ view, icon: Icon, label }: { view: AppView; icon: any; label: string }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => onNavigate(view)}
        className={`flex flex-col items-center justify-center w-full py-4 transition-all relative ${
          isActive ? 'text-ink bg-stone/20' : 'text-gray-400 hover:text-ink hover:bg-stone/10'
        }`}
      >
        {isActive && <div className="absolute top-0 left-0 right-0 h-[2px] bg-ink"></div>}
        <Icon size={20} strokeWidth={1.5} />
        <span className="text-[9px] mt-1 font-bold uppercase tracking-widest">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-paper shadow-2xl overflow-hidden relative border-x border-gray-200">
      <main className="flex-1 overflow-hidden relative font-sans">
        {children}
      </main>
      
      {/* Bottom Navigation */}
      <nav className="bg-paper border-t border-ink flex justify-around items-center sticky bottom-0 z-40">
        <NavItem view={AppView.BRAND_COMMAND} icon={LayoutIcon} label={t('navHome')} />
        <NavItem view={AppView.QUICK_POST} icon={PenTool} label={t('navPost')} />
        <NavItem view={AppView.CAMPAIGN_STUDIO} icon={TrendingUp} label={t('navCamp')} />
        <NavItem view={AppView.SOCIAL_ENGAGE} icon={MessageSquare} label={t('navInbox')} />
        <NavItem view={AppView.PROFILE} icon={User} label={t('navMe')} />
      </nav>

      {/* Global Toolbox Modal */}
      {isToolboxOpen && (
          <div className="absolute inset-0 z-50 bg-ink/90 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
              <div className="bg-paper w-full max-h-[90%] overflow-y-auto border-2 border-highlight shadow-2xl relative flex flex-col">
                  <button onClick={closeToolbox} className="absolute top-4 right-4 p-2 hover:bg-stone/20 rounded-full z-10">
                      <X size={24} />
                  </button>
                  <div className="p-8">
                      <h2 className="font-serif font-black text-3xl mb-1">{t('toolbox')}</h2>
                      <p className="font-mono text-xs text-gray-500 mb-8 uppercase tracking-widest">Strategic Auxiliary Units</p>
                      
                      <div className="space-y-4">
                          {tools.map((tool) => (
                              <button 
                                key={tool.id}
                                onClick={() => handleToolClick(tool.view)}
                                className="w-full flex items-center gap-4 p-4 border border-ink bg-white hover:bg-highlight hover:shadow-monocle transition-all text-left group"
                              >
                                  <div className={`w-12 h-12 ${tool.color} border border-ink flex items-center justify-center shrink-0`}>
                                      <tool.icon size={24} className="text-ink" />
                                  </div>
                                  <div>
                                      <h3 className="font-serif font-bold text-lg group-hover:underline">{tool.label}</h3>
                                      <p className="text-xs font-sans text-gray-600">{tool.desc}</p>
                                  </div>
                                  <ArrowUpRight className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};