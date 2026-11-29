import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { BrandCommand } from './components/BrandCommand';
import { QuickPost } from './components/QuickPost';
import { CampaignStudio } from './components/CampaignStudio';
import { BrandInsights } from './components/BrandInsights';
import { SocialEngage } from './components/SocialEngage';
import { Profile } from './components/Profile';
import { UniqueSellingLab } from './components/UniqueSellingLab';
import { ProductHub } from './components/ProductHub';
import { BrandSync } from './components/BrandSync';
import { SalesTracker } from './components/SalesTracker';
import { SuccessStories } from './components/SuccessStories';
import { BrandSelection } from './components/BrandSelection';
import { AppView } from './types';
import { LanguageProvider } from './contexts/LanguageContext';
import { BrandProvider, useBrand } from './contexts/BrandContext';
import { ToolboxProvider } from './contexts/ToolboxContext';
import { OnboardingProvider } from './contexts/OnboardingContext';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.BRAND_COMMAND);
  const { currentBrand } = useBrand();

  // If no brand is selected, force show Brand Selection
  if (!currentBrand) {
    return <BrandSelection />;
  }

  const renderView = () => {
    switch (currentView) {
      case AppView.BRAND_COMMAND:
        return <BrandCommand onNavigate={setCurrentView} />;
      case AppView.QUICK_POST:
        return <QuickPost onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      case AppView.CAMPAIGN_STUDIO:
        return <CampaignStudio onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      case AppView.BRAND_INSIGHTS:
        return <BrandInsights onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      case AppView.SOCIAL_ENGAGE:
        return <SocialEngage onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      case AppView.PROFILE:
        return <Profile onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      
      // Auxiliary Features
      case AppView.UNIQUE_SELLING_LAB:
        return <UniqueSellingLab onBack={() => setCurrentView(AppView.BRAND_COMMAND)} onNavigate={setCurrentView} />;
      case AppView.PRODUCT_HUB:
        return <ProductHub onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      case AppView.BRAND_SYNC:
        return <BrandSync onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      case AppView.SALES_TRACKER:
        return <SalesTracker onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
      case AppView.SUCCESS_STORIES:
        return <SuccessStories onBack={() => setCurrentView(AppView.BRAND_COMMAND)} />;
        
      default:
        return <BrandCommand onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ToolboxProvider>
        <OnboardingProvider>
          <BrandProvider>
            <AppContent />
          </BrandProvider>
        </OnboardingProvider>
      </ToolboxProvider>
    </LanguageProvider>
  );
};

export default App;