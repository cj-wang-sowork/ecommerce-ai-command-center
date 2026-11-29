import React, { useState, useEffect, useRef } from 'react';
import { generatePostContent, generateMarketingAngles } from '../services/geminiService';
import { Button } from './Button';
import { Wand2, Copy, Check, Share2, Image as ImageIcon, Sparkles, ChevronDown, Search, X, Camera } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';
import { useOnboarding } from '../contexts/OnboardingContext';
import { Product } from '../types';

interface QuickPostProps {
  onBack: () => void;
}

export const QuickPost: React.FC<QuickPostProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const { currentBrand } = useBrand();
  const { completeMission } = useOnboarding();
  
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Selection Modal State
  const [isSelectingProduct, setIsSelectingProduct] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Camera Modal State
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  // Fields
  const [usp, setUsp] = useState('');
  const [mot, setMot] = useState('');
  const [tone, setTone] = useState(currentBrand?.tone.split(',')[0] || 'Exciting');
  const [generateImage, setGenerateImage] = useState(false);
  
  // Suggestion State
  const [suggestions, setSuggestions] = useState<{usps: string[], mots: string[]}>({ usps: [], mots: [] });
  const [isAnalyzingProduct, setIsAnalyzingProduct] = useState(false);
  
  // Output State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [generatedImagePrompt, setGeneratedImagePrompt] = useState('');
  const [isScheduled, setIsScheduled] = useState(false);

  // Auto-analyze when product is selected
  useEffect(() => {
    const analyze = async () => {
        if (selectedProduct && currentBrand) {
            setIsAnalyzingProduct(true);
            setSuggestions({ usps: [], mots: [] }); // Reset
            
            // If product has its own USP, pre-fill it or add to suggestions
            if (selectedProduct.usp) {
                setUsp(selectedProduct.usp);
            } else {
                setUsp('');
            }
            setMot('');

            const result = await generateMarketingAngles(selectedProduct.name, currentBrand.name, currentBrand.description, language);
            setSuggestions(result);
            setIsAnalyzingProduct(false);
        }
    };
    analyze();
  }, [selectedProduct, currentBrand, language]);

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setCameraStream(stream);
      setIsCameraOpen(true);
      // Wait for the modal to render the video element
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      console.error("Camera access failed", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setIsCameraOpen(false);
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0);
        const imageDate = canvas.toDataURL('image/jpeg');
        
        // Create manual product
        const newProduct: Product = {
          id: `manual_${Date.now()}`,
          name: 'Manual Product Entry',
          image: imageDate,
          lastPosted: 'Never',
          trend: 'neutral',
          price: 'TBD',
          stock: 0,
          usp: 'New Item'
        };
        
        stopCamera();
        handleProductSelect(newProduct);
      }
    }
  };

  const handleProductSelect = (p: Product) => {
      setSelectedProduct(p);
      setIsSelectingProduct(false);
      setSearchTerm('');
  };

  const handleGenerate = async () => {
    if (!selectedProduct || !currentBrand) return;
    setIsGenerating(true);
    
    // Pass visual identity only if image generation is requested
    const identity = generateImage ? currentBrand.visualIdentity : undefined;

    const result = await generatePostContent(
        selectedProduct.name, 
        tone, 
        currentBrand.name,
        currentBrand.description,
        usp || selectedProduct.usp || '',
        mot,
        language,
        identity
    );
    
    setGeneratedContent(result.text);
    setGeneratedImagePrompt(result.imagePrompt || '');
    setIsGenerating(false);
    setStep(2);
  };

  const handleSchedule = () => {
      setIsScheduled(true);
      completeMission('first_post'); // Mission Complete!
      setTimeout(() => {
          onBack();
      }, 1500);
  };

  const toneOptions = [
    { label: t('toneExciting'), value: 'Exciting' },
    { label: t('toneProfessional'), value: 'Professional' },
    { label: t('toneCozy'), value: 'Cozy' },
    { label: t('toneUrgent'), value: 'Urgent' },
    { label: t('toneMinimalist'), value: 'Minimalist' },
    { label: t('toneFunny'), value: 'Funny' },
  ];

  if (!currentBrand) return null;

  // Filter products for search
  const filteredProducts = currentBrand.products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full bg-paper flex flex-col pb-20 relative">
      <MagazineHeader 
        title={t('quickPostTitle')} 
        onBack={onBack} 
        rightContent={<div className="text-xs font-mono border border-ink px-2 py-1">{currentBrand.name}</div>}
      />
      
      {/* Hidden Canvas for Capture */}
      <canvas ref={canvasRef} className="hidden" />

      <div className="p-6 flex-1 overflow-y-auto">
        {step === 1 ? (
          <div className="space-y-8 animate-fade-in">
            {/* 1. Product Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-3 border-l-4 border-highlight pl-2">{t('step1')}</label>
              
              <button 
                onClick={() => setIsSelectingProduct(true)}
                className="w-full bg-white border-2 border-ink p-4 shadow-monocle-sm flex items-center justify-between group active:translate-y-1 transition-all"
              >
                {selectedProduct ? (
                    <div className="flex items-center gap-4 text-left">
                        <img src={selectedProduct.image} className="w-12 h-12 object-cover border border-gray-300" />
                        <div>
                            <span className="block font-serif font-bold text-lg">{selectedProduct.name}</span>
                            <span className="text-xs font-mono text-gray-500">{selectedProduct.price}</span>
                        </div>
                    </div>
                ) : (
                    <span className="text-gray-400 font-serif italic text-lg">Select a product...</span>
                )}
                <ChevronDown className="text-ink group-hover:scale-110 transition-transform" />
              </button>
            </div>

            {/* 2. USP & MOT */}
            <div className={`transition-opacity duration-500 ${!selectedProduct ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              <label className="block text-xs font-bold uppercase tracking-widest mb-3 border-l-4 border-highlight pl-2">{t('step2')}</label>
              
              {isAnalyzingProduct && (
                  <div className="mb-4 flex items-center gap-2 text-xs font-mono text-gray-500 animate-pulse">
                      <Sparkles size={14} className="text-highlight fill-highlight" />
                      AI is analyzing product angles...
                  </div>
              )}

              <div className="space-y-6">
                  {/* USP Input */}
                  <div>
                      <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] uppercase font-bold text-gray-500">{t('uspLabel')}</span>
                          {suggestions.usps.length > 0 && <span className="text-[10px] text-highlight bg-ink px-1">AI Suggested</span>}
                      </div>
                      <input
                        type="text"
                        value={usp}
                        onChange={(e) => setUsp(e.target.value)}
                        placeholder={t('uspPlaceholder')}
                        className="w-full bg-white border border-gray-300 p-3 font-serif text-sm focus:border-ink outline-none mb-2"
                      />
                      {/* AI Chips */}
                      {suggestions.usps.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                              {suggestions.usps.map((s, i) => (
                                  <button 
                                    key={i} 
                                    onClick={() => setUsp(s)}
                                    className="text-[10px] border border-gray-200 bg-stone/20 px-2 py-1 hover:border-ink hover:bg-white transition-colors text-left"
                                  >
                                    {s}
                                  </button>
                              ))}
                          </div>
                      )}
                  </div>

                  {/* MOT Input */}
                  <div>
                      <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] uppercase font-bold text-gray-500">{t('motLabel')}</span>
                          {suggestions.mots.length > 0 && <span className="text-[10px] text-highlight bg-ink px-1">AI Suggested</span>}
                      </div>
                      <textarea
                        value={mot}
                        onChange={(e) => setMot(e.target.value)}
                        placeholder={t('motPlaceholder')}
                        className="w-full bg-white border border-gray-300 p-3 font-serif text-sm focus:border-ink outline-none resize-none h-20 mb-2"
                      />
                       {/* AI Chips */}
                       {suggestions.mots.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                              {suggestions.mots.map((s, i) => (
                                  <button 
                                    key={i} 
                                    onClick={() => setMot(s)}
                                    className="text-[10px] border border-gray-200 bg-stone/20 px-2 py-1 hover:border-ink hover:bg-white transition-colors text-left"
                                  >
                                    {s}
                                  </button>
                              ))}
                          </div>
                      )}
                  </div>
              </div>
            </div>

            {/* 3. Tone & Visuals */}
            <div className={`transition-opacity duration-500 ${!selectedProduct ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
              <label className="block text-xs font-bold uppercase tracking-widest mb-3 border-l-4 border-highlight pl-2">{t('step3')}</label>
              
              <div className="mb-4">
                 <button 
                    onClick={() => setGenerateImage(!generateImage)}
                    className={`w-full p-3 border flex items-center justify-center gap-2 transition-all ${generateImage ? 'bg-highlight border-ink text-ink font-bold' : 'bg-white border-gray-300 text-gray-500'}`}
                 >
                     {generateImage ? <Check size={16} /> : <Sparkles size={16} />}
                     {t('genImage')}
                 </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {toneOptions.map(tOption => (
                  <button
                    key={tOption.value}
                    onClick={() => setTone(tOption.value)}
                    className={`py-3 px-4 text-sm font-medium border text-left transition-all ${
                      tone === tOption.value 
                        ? 'bg-ink text-paper border-ink' 
                        : 'bg-transparent border-gray-300 text-gray-500 hover:border-ink hover:text-ink'
                    }`}
                  >
                    {tOption.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
             <div className="bg-white border border-ink p-6 shadow-monocle relative">
                <div className="absolute top-0 left-0 bg-highlight text-[10px] font-bold px-2 py-0.5 uppercase">Draft</div>
                <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4 mt-2">
                   <div className="w-8 h-8 bg-black flex items-center justify-center text-white rounded-full text-xs">
                        {currentBrand.logo}
                   </div>
                   <div>
                      <p className="font-serif font-bold text-sm">{currentBrand.namezh}</p>
                      <p className="text-[10px] font-mono text-gray-500 uppercase">Sponsored</p>
                   </div>
                </div>
                <p className="text-ink font-serif whitespace-pre-wrap text-base leading-relaxed">{generatedContent}</p>
                
                {generatedImagePrompt ? (
                  <div className="mt-4 bg-stone/20 p-4 border border-dashed border-gray-400 text-center relative overflow-hidden group">
                      <div className="absolute top-2 right-2 bg-black text-white text-[10px] px-2 py-1 uppercase">{t('genImagePrompt')}</div>
                      <ImageIcon className="mx-auto w-12 h-12 text-gray-400 mb-2" />
                      <p className="text-xs text-gray-500 font-mono italic">"{generatedImagePrompt.substring(0, 100)}..."</p>
                      <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="sm">View High-Res</Button>
                      </div>
                  </div>
                ) : (selectedProduct && (
                  <div className="mt-4 border border-gray-100">
                    <img src={selectedProduct.image} className="w-full h-auto grayscale hover:grayscale-0 transition-all" />
                  </div>
                ))}
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="flex items-center gap-2 justify-center">
                   <Copy size={16} /> {t('copyText')}
                </Button>
                <Button variant="outline" className="flex items-center gap-2 justify-center">
                   <Share2 size={16} /> {t('sharePreview')}
                </Button>
             </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-paper border-t border-ink sticky bottom-0 z-20">
        {step === 1 ? (
          <Button 
            fullWidth 
            onClick={handleGenerate} 
            disabled={!selectedProduct || !usp || !mot || isGenerating}
            size="lg"
            className="flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <span className="font-mono">{t('thinking')}</span>
            ) : (
              <>
                <Wand2 size={18} /> {t('generateVersions')}
              </>
            )}
          </Button>
        ) : (
           <div className="flex gap-4">
              <Button variant="secondary" className="flex-1" onClick={() => setStep(1)}>{t('back')}</Button>
              <Button 
                fullWidth 
                onClick={handleSchedule}
                disabled={isScheduled}
                className="flex-[2] flex items-center justify-center gap-2 bg-ink text-white"
              >
                 {isScheduled ? <Check size={18} /> : <Check size={18} />} {isScheduled ? 'Scheduled!' : t('schedulePost')}
              </Button>
           </div>
        )}
      </div>

      {/* Product Selection Modal */}
      {isSelectingProduct && !isCameraOpen && (
          <div className="absolute inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-end sm:items-center justify-center animate-fade-in">
              <div className="bg-paper w-full sm:w-[90%] sm:max-h-[85%] h-[90%] flex flex-col border-t-2 sm:border-2 border-ink shadow-2xl rounded-t-xl sm:rounded-none">
                  {/* Header */}
                  <div className="p-4 border-b border-ink flex justify-between items-center bg-white rounded-t-xl sm:rounded-none">
                      <h3 className="font-serif font-bold text-xl">Select Product</h3>
                      <button onClick={() => setIsSelectingProduct(false)} className="p-2 hover:bg-stone/20 rounded-full">
                          <X size={24} />
                      </button>
                  </div>

                  {/* Search Bar */}
                  <div className="p-4 bg-stone/20 border-b border-gray-200">
                      <div className="relative">
                          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                          <input 
                            autoFocus
                            type="text" 
                            placeholder="Search catalog..." 
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 focus:border-ink outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                      </div>
                  </div>

                  {/* List */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-2">
                      {filteredProducts.map(p => (
                          <button 
                            key={p.id}
                            onClick={() => handleProductSelect(p)}
                            className={`w-full flex items-center gap-4 p-3 border transition-all text-left group ${selectedProduct?.id === p.id ? 'bg-ink text-paper border-ink' : 'bg-white border-gray-200 hover:border-ink'}`}
                          >
                              <img src={p.image} className="w-12 h-12 object-cover border border-gray-300" />
                              <div className="flex-1">
                                  <div className="flex justify-between">
                                    <span className="font-serif font-bold text-base">{p.name}</span>
                                    <span className={`text-xs font-mono ${selectedProduct?.id === p.id ? 'text-gray-400' : 'text-gray-500'}`}>{p.price}</span>
                                  </div>
                                  <div className="flex gap-2 mt-1">
                                      <span className={`text-[10px] uppercase border px-1 ${selectedProduct?.id === p.id ? 'border-gray-500 text-gray-400' : 'border-gray-200 text-gray-400'}`}>Stock: {p.stock}</span>
                                      {p.usp && <span className="text-[10px] bg-highlight text-ink px-1 truncate max-w-[120px]">{p.usp}</span>}
                                  </div>
                              </div>
                              {selectedProduct?.id === p.id && <Check size={18} />}
                          </button>
                      ))}

                      {filteredProducts.length === 0 && (
                          <div className="text-center py-8 text-gray-500">
                              <p className="mb-2">No products found.</p>
                              <button 
                                onClick={startCamera}
                                className="text-sm font-bold underline flex items-center justify-center gap-1 mx-auto hover:text-ink transition-colors"
                              >
                                  <Camera size={14} /> Add Manual Product (Photo)
                              </button>
                          </div>
                      )}
                  </div>
              </div>
          </div>
      )}

      {/* Camera Modal */}
      {isCameraOpen && (
        <div className="absolute inset-0 z-50 bg-black flex flex-col">
           <div className="absolute top-4 right-4 z-10">
              <button onClick={stopCamera} className="p-2 bg-black/50 text-white rounded-full backdrop-blur-md">
                 <X size={24} />
              </button>
           </div>
           
           <div className="flex-1 relative">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
           </div>

           <div className="p-8 bg-black flex justify-center pb-12">
               <button 
                 onClick={handleCapture}
                 className="w-16 h-16 rounded-full border-4 border-white bg-white/20 flex items-center justify-center active:scale-95 transition-transform"
               >
                  <div className="w-12 h-12 bg-white rounded-full"></div>
               </button>
           </div>
        </div>
      )}
    </div>
  );
};