import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BrandProfile, Product, Campaign, Message, VisualIdentity, BrandStrategy } from '../types';

// Mock Data for Taiwan Brands

// 1. GreenLeaf Style (Skincare/Eco)
const brandGreen: BrandProfile = {
  id: 'green',
  name: 'GreenLeaf',
  namezh: '綠葉生活',
  description: 'More is less. 深入減法的純淨保養，不僅對肌膚好，更對環境好。',
  category: 'Clean Beauty',
  logo: '🌱',
  tone: 'Professional, Sincere, Educational',
  websiteUrl: 'https://example.com/greenleaf',
  brandColor: 'bg-green-100',
  visualIdentity: {
    primaryColor: '#4A6741',
    secondaryColor: '#F5F5F0',
    styleKeywords: ['Natural', 'Clean', 'Minimalist', 'Soft Lighting', 'Plant-based'],
    fontStyle: 'Sans-Serif, Clean'
  },
  products: [
    { id: 'g1', name: '植萃修護油', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=200', lastPosted: '5 days ago', trend: 'up', price: 'NT$ 820', stock: 150, usp: '100% Natural' },
    { id: 'g2', name: '純淨卸妝油', image: 'https://images.unsplash.com/photo-1556228720-19779d460d3d?auto=format&fit=crop&q=80&w=200', lastPosted: '12 days ago', trend: 'neutral', price: 'NT$ 580', stock: 80, usp: 'No Mineral Oil' },
    { id: 'g3', name: '頭皮淨化洗髮精', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=200', lastPosted: '2 days ago', trend: 'down', price: 'NT$ 450', stock: 300, usp: 'Propolis' },
  ],
  activeCampaign: {
    id: 'c_green', title: '空瓶回收計畫 2.0', status: 'active', progress: 75, startDate: 'Oct 1', description: '將永續進行到底，邀消費者回收舊瓶換購物金。'
  },
  mockMessages: [
    { id: 'm1', user: 'jessie_wang', content: '請問修護油適合油性肌膚嗎？怕會長痘痘 > <', platform: 'instagram', sentiment: 'question', isReplied: false, isLead: true },
    { id: 'm2', user: 'eco_life', content: '收到包裝了！真的很喜歡你們減少紙盒的設計，支持！', platform: 'facebook', sentiment: 'positive', isReplied: false, isLead: false },
    { id: 'm3', user: 'angry_cat', content: '為什麼這次的出貨速度這麼慢？已經等了五天了...', platform: 'instagram', sentiment: 'negative', isReplied: false, isLead: false },
  ]
};

// 2. MODA Style (Fast Fashion)
const brandFashion: BrandProfile = {
  id: 'fashion',
  name: 'MODA',
  namezh: 'MODA',
  description: 'Life is sweet. 台灣國民女裝，用最舒適的質感陪你度過每一天。',
  category: 'Fashion',
  logo: '🎀',
  tone: 'Sweet, Lifestyle, Chill',
  websiteUrl: 'https://example.com/moda',
  brandColor: 'bg-pink-100',
  visualIdentity: {
    primaryColor: '#F4C2C2',
    secondaryColor: '#FFFFFF',
    styleKeywords: ['Sweet', 'Cozy', 'Pastel', 'Lifestyle', 'Bright'],
    fontStyle: 'Rounded, Friendly'
  },
  products: [
    { id: 'p1', name: '美圖瘦瘦褲', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=200', lastPosted: '1 day ago', trend: 'up', price: 'NT$ 790', stock: 500, usp: 'Slim Fit' },
    { id: 'p2', name: '奶油感針織上衣', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=200', lastPosted: '3 days ago', trend: 'neutral', price: 'NT$ 590', stock: 120, usp: 'Soft Touch' },
    { id: 'p3', name: '插畫聯名T', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=200', lastPosted: '7 days ago', trend: 'up', price: 'NT$ 490', stock: 0, usp: 'Limited Edition' },
  ],
  activeCampaign: {
    id: 'c_fashion', title: '雙11 暖身慶', status: 'planning', progress: 30, startDate: 'Nov 1', description: '全館 5 折起，滿額贈限定毛毯。'
  },
  mockMessages: [
    { id: 'm1', user: 'kiki_lin', content: '瘦瘦褲會有黑色的 S 號補貨嗎？想買！', platform: 'instagram', sentiment: 'question', isReplied: false, isLead: true },
    { id: 'm2', user: 'fashion_daily', content: '這件針織材質會不會刺？', platform: 'instagram', sentiment: 'question', isReplied: false, isLead: true },
    { id: 'm3', user: 'customer_001', content: '衣服下水後縮水了，品質有點失望。', platform: 'facebook', sentiment: 'negative', isReplied: false, isLead: false },
  ]
};

// 3. ArmorCase Style (Tech Accessories)
const brandTech: BrandProfile = {
  id: 'tech',
  name: 'ArmorCase',
  namezh: '盔甲殼',
  description: '進化你的防護。軍規防摔，展現個人風格的防護配件首選。',
  category: 'Tech Accessories',
  logo: '🛡️',
  tone: 'Bold, Innovative, Confident',
  websiteUrl: 'https://example.com/armorcase',
  brandColor: 'bg-gray-100',
  visualIdentity: {
    primaryColor: '#000000',
    secondaryColor: '#FFD700',
    styleKeywords: ['High Tech', 'Bold', 'Contrast', 'Studio Lighting', 'Sleek'],
    fontStyle: 'Bold, Modern'
  },
  products: [
    { id: 't1', name: 'Classic 防摔殼', image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&q=80&w=200', lastPosted: '2 days ago', trend: 'up', price: 'NT$ 980', stock: 1000, usp: 'Military Grade' },
    { id: 't2', name: 'Hybrid 邊框背蓋兩用', image: 'https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&q=80&w=200', lastPosted: '10 days ago', trend: 'down', price: 'NT$ 800', stock: 250, usp: 'Customizable' },
    { id: 't3', name: '3D 抗衝擊保護貼', image: 'https://images.unsplash.com/photo-1616353071588-708dcff912e2?auto=format&fit=crop&q=80&w=200', lastPosted: '5 days ago', trend: 'neutral', price: 'NT$ 860', stock: 500, usp: 'Impact Resistant' },
  ],
  activeCampaign: {
    id: 'c_tech', title: '旗艦新機上市預購', status: 'active', progress: 90, startDate: 'Sep 15', description: '新機防護，刻不容緩。預購享早鳥優惠。'
  },
  mockMessages: [
    { id: 'm1', user: 'tech_geek', content: '請問這款支援 MagSafe 磁吸充電嗎？吸力夠強嗎？', platform: 'facebook', sentiment: 'question', isReplied: false, isLead: true },
    { id: 'm2', user: 'apple_fan', content: '用了三年手機摔了無數次都沒事，真的猛！', platform: 'instagram', sentiment: 'positive', isReplied: false, isLead: false },
    { id: 'm3', user: 'angry_user', content: '邊框用久了會變鬆，是正常的嗎？', platform: 'facebook', sentiment: 'negative', isReplied: false, isLead: false },
  ]
};

const brands = [brandGreen, brandFashion, brandTech];

interface BrandContextType {
  currentBrand: BrandProfile | null;
  selectBrand: (id: string) => void;
  availableBrands: BrandProfile[];
  campaigns: Campaign[]; // List of all campaigns
  addCampaign: (campaign: Campaign) => void;
  updateBrandStrategy: (strategy: BrandStrategy) => void;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export const BrandProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentBrand, setCurrentBrand] = useState<BrandProfile | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  const selectBrand = (id: string) => {
    const found = brands.find(b => b.id === id);
    if (found) {
        setCurrentBrand(found);
        // Initialize campaigns with the active one if mock data
        setCampaigns([found.activeCampaign]);
    }
  };

  const addCampaign = (campaign: Campaign) => {
    setCampaigns(prev => [campaign, ...prev]);
  };

  const updateBrandStrategy = (strategy: BrandStrategy) => {
    if (currentBrand) {
        setCurrentBrand({ ...currentBrand, brandStrategy: strategy });
    }
  };

  return (
    <BrandContext.Provider value={{ currentBrand, selectBrand, availableBrands: brands, campaigns, addCampaign, updateBrandStrategy }}>
      {children}
    </BrandContext.Provider>
  );
};

export const useBrand = () => {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error('useBrand must be used within a BrandProvider');
  }
  return context;
};
