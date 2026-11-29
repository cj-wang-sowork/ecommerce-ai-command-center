export enum AppView {
  BRAND_SELECTION = 'BRAND_SELECTION', // New Entry View
  BRAND_COMMAND = 'BRAND_COMMAND',
  QUICK_POST = 'QUICK_POST',
  CAMPAIGN_STUDIO = 'CAMPAIGN_STUDIO',
  BRAND_INSIGHTS = 'BRAND_INSIGHTS',
  SOCIAL_ENGAGE = 'SOCIAL_ENGAGE',
  PROFILE = 'PROFILE',
  // Auxiliary Features
  UNIQUE_SELLING_LAB = 'UNIQUE_SELLING_LAB',
  PRODUCT_HUB = 'PRODUCT_HUB',
  BRAND_SYNC = 'BRAND_SYNC',
  SALES_TRACKER = 'SALES_TRACKER',
  SUCCESS_STORIES = 'SUCCESS_STORIES'
}

export interface Product {
  id: string;
  name: string;
  image: string;
  lastPosted: string;
  trend: 'up' | 'down' | 'neutral';
  price?: string;
  stock?: number;
  usp?: string;
  category?: string;
}

export interface Campaign {
  id: string;
  title: string;
  status: 'planning' | 'active' | 'completed';
  progress: number;
  startDate: string;
  description?: string;
}

export interface Message {
  id: string;
  user: string;
  content: string;
  platform: 'instagram' | 'facebook';
  sentiment: 'positive' | 'neutral' | 'negative' | 'question';
  isReplied: boolean;
  isLead: boolean;
}

export enum MasterPersona {
  STEVE = 'Product Visionary',
  SETH = 'Viral Marketer',
  YVON = 'Sustainability Leader'
}

export interface VisualIdentity {
    logoUrl?: string;
    primaryColor: string;
    secondaryColor: string;
    styleKeywords: string[]; // e.g. "Minimalist", "Warm", "High Contrast"
    fontStyle: string;
}

export interface BrandStrategy {
    title: string;
    content: string; // The full strategy text/story
    dateEstablished: string;
    score?: number;
}

export interface BrandProfile {
  id: string;
  name: string; // e.g., GreenLeaf
  namezh: string; // e.g., 綠葉生活
  description: string;
  category: string;
  logo: string; // emoji or url
  tone: string; // e.g., Sincere, Educational
  products: Product[];
  activeCampaign: Campaign;
  mockMessages: Message[];
  websiteUrl: string;
  brandColor: string;
  visualIdentity: VisualIdentity;
  brandStrategy?: BrandStrategy; // Optional, set via Lab
}

export interface Mission {
  id: string;
  titleKey: string;
  descKey: string;
  xp: number;
  isCompleted: boolean;
  actionView: AppView;
  icon: any; // Lucide icon component
}
