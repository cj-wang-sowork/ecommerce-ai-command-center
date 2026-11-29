import React, { useState, useRef } from 'react';
import { AppView } from '../types';
import { Button } from './Button';
import { TrendingUp, ArrowUpRight, Calendar, MessageSquare, PenTool, Layout as LayoutIcon, Info, X, Eye, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';
import { OnboardingWidget } from './OnboardingWidget';

interface BrandCommandProps {
  onNavigate: (view: AppView) => void;
}

interface Recommendation {
  id: string;
  type: 'PRODUCT_OPP' | 'COMPETITOR' | 'TREND_INSIGHT';
  priority: 'HIGH' | 'MEDIUM';
  title: string;
  subtitle: string;
  reason: string;
  actionLabel: string;
  actionView: AppView;
  aiConfidence: number;
  dataSource: string;
}

export const BrandCommand: React.FC<BrandCommandProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { currentBrand, campaigns } = useBrand();
  
  // State for Long Press Modal
  const [peekData, setPeekData] = useState<Recommendation | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fallback if no brand
  if (!currentBrand) return null;

  // Dynamic Date
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const products = currentBrand.products;
  const heroProduct = products[0]; 
  const secondaryProduct = products[1] || products[0];
  const activeCampaign = campaigns.length > 0 ? campaigns[0] : currentBrand.activeCampaign;

  // Mock Recommendations Data - Strictly 3 Items, Market Data Only
  const recommendations: Recommendation[] = [
    {
      id: 'rec_product',
      type: 'PRODUCT_OPP',
      priority: 'HIGH',
      title: `今日主打：${heroProduct.name}`,
      subtitle: '氣溫驟降 + 搜尋量飆升',
      reason: `"氣象預警顯示今晚降溫 5°C。該單品關鍵字搜尋量 WoW +230%，且已 5 天未曝光。建議立即發布，承接自然流量。"`,
      actionLabel: t('createPost'),
      actionView: AppView.QUICK_POST,
      aiConfidence: 96,
      dataSource: 'Weather API + Google Trends'
    },
    {
      id: 'rec_competitor',
      type: 'COMPETITOR',
      priority: 'HIGH',
      title: '主要競品 最新動態',
      subtitle: '突發「全館免運」活動',
      reason: `"監測到主要競品一小時前啟動限時免運。為避免客群流失，建議發布限時動態，強調我們現有的『${activeCampaign.title}』優惠或材質優勢。"`,
      actionLabel: '擬定對策',
      actionView: AppView.CAMPAIGN_STUDIO,
      aiConfidence: 89,
      dataSource: 'Competitor Social Monitor'
    },
    {
      id: 'rec_trend',
      type: 'TREND_INSIGHT',
      priority: 'MEDIUM',
      title: `趨勢爆紅：${secondaryProduct.name}`,
      subtitle: 'IG #早秋穿搭 互動狂飆',
      reason: `"監測到社群 #早秋穿搭 標籤互動率本週成長 45%。此單品視覺風格與目前熱門貼文高度重疊，建議拍攝 Reels 搶佔演算法紅利。"`,
      actionLabel: '生成內容',
      actionView: AppView.QUICK_POST,
      aiConfidence: 92,
      dataSource: 'Instagram Hashtag Analytics'
    }
  ];

  // Long Press Handlers
  const handleTouchStart = (rec: Recommendation) => {
    timerRef.current = setTimeout(() => {
      setPeekData(rec);
      // Haptic feedback if available
      if (navigator.vibrate) navigator.vibrate(50);
    }, 600); // 600ms long press
  };

  const handleTouchEnd = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const getTypeLabel = (type: Recommendation['type']) => {
      switch(type) {
          case 'PRODUCT_OPP': return '產品機會';
          case 'COMPETITOR': return '競品動態';
          case 'TREND_INSIGHT': return '趨勢爆紅';
          default: return type;
      }
  };

  const getTypeColor = (type: Recommendation['type']) => {
      switch(type) {
          case 'PRODUCT_OPP': return 'bg-ink text-paper'; // Black
          case 'COMPETITOR': return 'bg-red-600 text-white'; // Red
          case 'TREND_INSIGHT': return 'bg-blue-600 text-white'; // Blue
          default: return 'bg-gray-500 text-white';
      }
  };

  return (
    <div className="pb-24 bg-paper min-h-screen relative select-none">
      <MagazineHeader 
        title={t('brandCommand')} 
        rightContent={
          <div className="text-right">
               <div className="text-3xl font-serif font-bold text-ink leading-none">94</div>
               <div className="text-[9px] uppercase tracking-widest text-gray-500 mt-1">{t('health')}</div>
          </div>
        }
      />

      {/* Peek Modal (Long Press) */}
      {peekData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm animate-fade-in" onClick={() => setPeekData(null)}>
           <div className="bg-paper w-[85%] border-2 border-highlight p-6 shadow-2xl relative transform scale-100 transition-transform">
              <button onClick={() => setPeekData(null)} className="absolute top-2 right-2 p-2"><X size={20} /></button>
              
              <div className="flex items-center gap-2 mb-4 text-highlight">
                 <Eye size={20} />
                 <span className="font-bold text-xs uppercase tracking-widest">AI Logic Peek</span>
              </div>
              
              <h3 className="font-serif font-bold text-xl mb-4">{peekData.title}</h3>
              
              <div className="space-y-4 font-mono text-xs">
                 <div className="bg-stone/20 p-3">
                    <span className="block text-gray-500 mb-1">AI Confidence Score</span>
                    <div className="w-full bg-gray-300 h-2 mb-1">
                       <div className="bg-ink h-full transition-all duration-1000" style={{width: `${peekData.aiConfidence}%`}}></div>
                    </div>
                    <span className="font-bold">{peekData.aiConfidence}% match with current market trends</span>
                 </div>
                 
                 <div className="bg-stone/20 p-3">
                    <span className="block text-gray-500 mb-1">Data Source</span>
                    <span className="font-bold">{peekData.dataSource}</span>
                 </div>
              </div>
              
              <p className="mt-6 text-center text-xs text-gray-400 uppercase tracking-widest">Release to close</p>
           </div>
        </div>
      )}

      <div className="p-6 space-y-8">
        {/* Onboarding Widget */}
        <OnboardingWidget onNavigate={onNavigate} />

        {/* Hero: The Daily Brief (Horizontal Swipe) */}
        <section className="relative">
          <div className="flex justify-between items-center mb-4 pl-4 border-l-4 border-highlight">
             <h3 className="text-sm font-bold uppercase tracking-widest text-ink">{t('todaysFocus')}</h3>
             <span className="text-[10px] bg-stone/50 px-2 py-0.5 rounded-full text-gray-500 flex items-center gap-1">
                Swipe <ArrowRight size={10} />
             </span>
          </div>
          
          {/* Carousel Container */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-6 px-6 no-scrollbar">
            {recommendations.map((rec) => (
                <div 
                  key={rec.id}
                  className="min-w-[92%] snap-center bg-white border-2 border-ink p-6 shadow-monocle relative active:scale-[0.99] transition-transform"
                  onTouchStart={() => handleTouchStart(rec)}
                  onTouchEnd={handleTouchEnd}
                  onMouseDown={() => handleTouchStart(rec)} // For desktop testing
                  onMouseUp={handleTouchEnd}
                  onMouseLeave={handleTouchEnd}
                >
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <div className={`text-xs font-bold px-2 py-1 uppercase tracking-wide ${getTypeColor(rec.type)}`}>
                                {getTypeLabel(rec.type)}
                            </div>
                            <span className="font-serif italic text-gray-400 text-sm">{dateStr}</span>
                        </div>
                        
                        <h2 className="text-2xl font-serif font-bold mb-1 leading-tight">
                        {rec.title}
                        </h2>
                        <h3 className="text-sm font-bold text-gray-500 mb-3">{rec.subtitle}</h3>
                        
                        <p className="text-gray-600 font-sans text-sm leading-relaxed border-l-2 border-gray-200 pl-4 italic">
                        {rec.reason}
                        </p>
                    </div>
                    
                    <div className="flex gap-3">
                        <Button 
                            variant="primary" 
                            onClick={() => onNavigate(rec.actionView)}
                            className="flex-1"
                        >
                            {rec.actionLabel}
                        </Button>
                        <Button variant="secondary" onClick={() => {}}>
                            {t('skip')}
                        </Button>
                    </div>

                    <div className="absolute -bottom-6 left-0 right-0 flex justify-center opacity-0">
                       <span className="text-[10px] text-gray-400">Long press to peek data</span>
                    </div>
                </div>
            ))}
            
            {/* Spacer for right padding */}
            <div className="min-w-[4vw] snap-align-none"></div>
          </div>
          
          <div className="text-center mt-[-10px]">
             <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">Long press card to view data source</span>
          </div>
        </section>

        {/* Quick Actions - Grid Layout */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: t('quickActionPost'), icon: PenTool, view: AppView.QUICK_POST },
            { label: t('quickActionCampaign'), icon: LayoutIcon, view: AppView.CAMPAIGN_STUDIO },
            { label: t('quickActionReply'), icon: MessageSquare, view: AppView.SOCIAL_ENGAGE, alert: 3 },
            { label: t('quickActionInsights'), icon: TrendingUp, view: AppView.BRAND_INSIGHTS },
          ].map((item, idx) => (
            <button 
              key={idx}
              onClick={() => onNavigate(item.view)} 
              className="group p-5 bg-white border border-ink hover:bg-ink hover:text-paper transition-all text-left flex flex-col justify-between h-32 relative active:scale-95"
            >
              {item.alert && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
              <item.icon size={24} strokeWidth={1.5} />
              <span className="font-serif font-bold text-lg">{item.label}</span>
              <ArrowUpRight size={16} className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>

        {/* Upcoming Events - List Style */}
        <section>
          <div className="flex items-center justify-between border-b border-gray-300 pb-2 mb-4">
             <h3 className="text-sm font-bold uppercase tracking-widest text-ink">{t('upcoming')}</h3>
             <Calendar size={16} />
          </div>
          
          <div className="bg-stone/30 border border-stone p-4">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                 <div className="text-center">
                    <span className="block text-xs font-bold uppercase text-gray-500">Nov</span>
                    <span className="block text-3xl font-serif font-black">11</span>
                 </div>
                 <div>
                    <h4 className="font-serif font-bold text-lg">{activeCampaign.title}</h4>
                    <div className="inline-block px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-wide mt-1">
                      {activeCampaign.status === 'planning' ? t('planningRequired') : activeCampaign.status}
                    </div>
                 </div>
              </div>
              <Button size="sm" variant="outline" onClick={() => onNavigate(AppView.CAMPAIGN_STUDIO)}>
                {t('plan')}
              </Button>
            </div>
          </div>
        </section>

        {/* Product Status - Table Style */}
        <section>
           <h3 className="text-sm font-bold uppercase tracking-widest text-ink mb-4">{t('productWatch')}</h3>
           <div className="border-t-2 border-ink">
              {products.map((p) => (
                 <div key={p.id} className="flex items-center justify-between py-4 border-b border-gray-200">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-gray-200 border border-black overflow-hidden relative">
                         <img src={p.image} className="absolute inset-0 w-full h-full object-cover grayscale" />
                       </div>
                       <div>
                          <h4 className="font-serif font-bold text-base leading-none mb-1">{p.name}</h4>
                          <p className="text-xs font-mono text-gray-500">{t('lastPosted')} {p.lastPosted}</p>
                       </div>
                    </div>
                    <div className="flex flex-col items-end">
                       {p.trend === 'up' && <TrendingUp size={16} className="text-green-600 mb-2" />}
                       {p.trend === 'down' && <TrendingUp size={16} className="text-red-600 mb-2 rotate-180" />}
                       <button onClick={() => onNavigate(AppView.QUICK_POST)} className="text-xs underline font-bold hover:text-gray-600">
                         ACTION
                       </button>
                    </div>
                 </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
};
