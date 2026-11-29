import React, { useState, useEffect, useRef } from 'react';
import { Button } from './Button';
import { Keyboard, Zap, Link as LinkIcon, Check, ArrowRight, ShieldCheck, Camera, RotateCcw, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { analyzeBrandUSP } from '../services/geminiService';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';
import { useOnboarding } from '../contexts/OnboardingContext';
import { AppView } from '../types';

interface Props {
  onBack: () => void;
  onNavigate?: (view: AppView) => void; 
}

export const UniqueSellingLab: React.FC<Props> = ({ onBack, onNavigate }) => {
  const { t, language } = useLanguage();
  const { currentBrand, updateBrandStrategy } = useBrand();
  const { completeMission } = useOnboarding(); 
  
  const [step, setStep] = useState(1);
  const [inputMode, setInputMode] = useState<'text'|'photo'|'url'>('text');
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [showNotification, setShowNotification] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Camera State
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string>('');

  useEffect(() => {
    if (currentBrand && !inputText && inputMode === 'text') {
        setInputText(currentBrand.description);
    }
    
    // Cleanup stream on unmount or mode change
    return () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    };
  }, [currentBrand, inputMode]);

  const startCamera = async () => {
      try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ 
              video: { facingMode: 'environment' } 
          });
          setStream(mediaStream);
          if (videoRef.current) {
              videoRef.current.srcObject = mediaStream;
          }
          setCameraError('');
      } catch (err) {
          console.error("Camera Error:", err);
          setCameraError("Unable to access camera. Please check permissions.");
      }
  };

  const stopCamera = () => {
      if (stream) {
          stream.getTracks().forEach(track => track.stop());
          setStream(null);
      }
  };

  const handleCapture = () => {
      if (videoRef.current && canvasRef.current) {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          const context = canvas.getContext('2d');
          if (context) {
              context.drawImage(video, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL('image/jpeg');
              setCapturedImage(dataUrl);
              stopCamera();
          }
      }
  };

  const handleRetake = () => {
      setCapturedImage(null);
      startCamera();
  };

  // Toggle Camera when switching to Photo mode
  useEffect(() => {
      if (inputMode === 'photo' && !capturedImage) {
          startCamera();
      } else {
          stopCamera();
      }
  }, [inputMode]);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const effectiveInput = inputMode === 'photo' 
        ? "User provided a photo of the product packaging/design for analysis." 
        : inputMode === 'url' ? `Content from URL: ${inputText}` : inputText;
                           
    const result = await analyzeBrandUSP(effectiveInput, inputMode, language);
    setAnalysisResult(result);
    setIsAnalyzing(false);
    setStep(2);
    
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
  };

  const handleSelectStrategy = (title: string, content: string) => {
    updateBrandStrategy({
        title,
        content,
        dateEstablished: new Date().toLocaleDateString()
    });
    
    // Complete the Onboarding Mission
    completeMission('strategy_dna');
    
    setShowSuccessModal(true);
  };

  const handleGoToMission = () => {
      // Close Lab
      onBack();
  };

  // Helper to parse the AI Markdown response
  const parseStrategies = (text: string) => {
    const strategies = text.split('## Option').slice(1).map(opt => {
        const lines = opt.trim().split('\n');
        const title = lines[0].replace(/^\d+:/, '').trim();
        const content = lines.slice(1).join('\n');
        return { title, content };
    });
    return strategies;
  };

  const parsedStrategies = parseStrategies(analysisResult);

  return (
    <div className="h-full bg-paper flex flex-col pb-20 relative">
      <MagazineHeader title={t('labTitle')} onBack={onBack} rightContent={<p className="text-[10px] font-mono text-gray-500 w-20 text-right">{t('labDesc')}</p>} />
      
      {/* Hidden Canvas for Capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Success Modal (Gamification) */}
      {showSuccessModal && (
          <div className="absolute inset-0 z-50 bg-ink/90 flex items-center justify-center p-6 backdrop-blur-md animate-fade-in">
              <div className="bg-paper border-2 border-highlight shadow-2xl w-full max-w-sm overflow-hidden transform scale-100">
                  <div className="bg-highlight p-4 flex justify-center">
                      <ShieldCheck size={48} className="text-ink" />
                  </div>
                  <div className="p-6 text-center">
                      <h2 className="font-serif font-black text-2xl mb-2">{t('identityEstablished')}</h2>
                      <p className="text-gray-600 text-sm mb-6">{t('identitySubtitle')}</p>
                      
                      <div className="bg-gray-100 p-3 mb-6 inline-block border border-gray-300">
                          <span className="font-mono font-bold text-ink">{t('rewardPts')}</span>
                      </div>

                      <div className="border-t border-gray-200 pt-6">
                          <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">{t('nextMission')}</p>
                          <p className="font-serif font-bold text-lg mb-6">{t('missionDesc')}</p>
                          <Button fullWidth onClick={handleGoToMission} className="flex items-center justify-center gap-2">
                              {t('goToMission')} <ArrowRight size={16} />
                          </Button>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* Notification Toast */}
      {showNotification && (
          <div className="absolute top-20 left-4 right-4 bg-ink text-paper p-4 shadow-xl z-40 flex items-center gap-4 animate-slide-up border-l-4 border-highlight">
              <div className="bg-highlight text-ink rounded-full p-1"><Check size={16} /></div>
              <div>
                  <h4 className="font-bold text-sm">{t('labNotifTitle')}</h4>
                  <p className="text-xs text-gray-300">{t('labNotifDesc')}</p>
              </div>
          </div>
      )}

      <div className="p-6 flex-1 overflow-y-auto">
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
             <div className="bg-white border-2 border-ink p-6 shadow-monocle">
                <h2 className="font-serif font-bold text-xl mb-4">{t('labStep1')}</h2>
                <p className="font-sans text-sm text-gray-600 mb-6">{t('labStep1Desc')}</p>
                
                <div className="flex gap-0 border border-ink mb-4">
                   <button 
                    onClick={() => setInputMode('text')}
                    className={`flex-1 py-3 flex items-center justify-center text-xs font-bold uppercase transition-colors ${inputMode === 'text' ? 'bg-ink text-white' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
                   >
                     <Keyboard size={14} className="mr-2" /> {t('inputTypeText')}
                   </button>
                   <button 
                    onClick={() => setInputMode('photo')}
                    className={`flex-1 py-3 flex items-center justify-center text-xs font-bold uppercase transition-colors border-l border-ink ${inputMode === 'photo' ? 'bg-ink text-white' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
                   >
                     <Camera size={14} className="mr-2" /> {t('inputTypePhoto')}
                   </button>
                   <button 
                    onClick={() => setInputMode('url')}
                    className={`flex-1 py-3 flex items-center justify-center text-xs font-bold uppercase transition-colors border-l border-ink ${inputMode === 'url' ? 'bg-ink text-white' : 'bg-white text-gray-500 hover:bg-gray-100'}`}
                   >
                     <LinkIcon size={14} className="mr-2" /> {t('inputTypeUrl')}
                   </button>
                </div>

                {inputMode === 'text' && (
                    <textarea 
                    className="w-full h-32 p-4 border border-ink font-serif focus:ring-0 outline-none resize-none bg-stone/10"
                    placeholder="e.g., We sell recycled wool scarves to eco-conscious women aged 25-35..."
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    />
                )}
                
                {inputMode === 'photo' && (
                    <div className="h-64 border-2 border-ink bg-black relative overflow-hidden flex flex-col">
                        {cameraError ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-white p-4 text-center">
                                <X size={32} className="mb-2 text-red-500" />
                                <p className="text-sm">{cameraError}</p>
                                <Button size="sm" onClick={() => startCamera()} className="mt-4 !border-white !text-white">Retry</Button>
                            </div>
                        ) : capturedImage ? (
                            <div className="relative w-full h-full group">
                                <img src={capturedImage} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button onClick={handleRetake} variant="outline" className="bg-white border-white text-ink">
                                        <RotateCcw size={16} className="mr-2" /> Retake
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                                    <button 
                                        onClick={handleCapture}
                                        className="w-16 h-16 rounded-full border-4 border-white bg-white/20 hover:bg-white/40 flex items-center justify-center transition-colors backdrop-blur-sm"
                                    >
                                        <div className="w-12 h-12 bg-white rounded-full"></div>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                )}
                
                {inputMode === 'url' && (
                    <input 
                    type="url"
                    className="w-full p-4 border border-ink font-serif focus:ring-0 outline-none bg-stone/10"
                    placeholder={t('inputUrlPlaceholder')}
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    />
                )}
             </div>
             
             <Button fullWidth onClick={handleAnalyze} disabled={(!inputText && !capturedImage) || isAnalyzing}>
                {isAnalyzing ? t('labAnalyze') : 'Start Analysis'}
             </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-slide-up">
             <div className="flex items-center justify-between mb-4">
               <h2 className="font-serif font-bold text-xl">{t('labStep2')}</h2>
               <span className="text-xs font-mono bg-highlight px-2 py-1 border border-ink">AI Generated</span>
             </div>

             <div className="space-y-6">
               {parsedStrategies.length > 0 ? parsedStrategies.map((strategy, idx) => (
                   <div key={idx} className="border-2 border-ink bg-white p-5 shadow-monocle relative group transition-all">
                        {idx === 0 && <div className="absolute top-0 right-0 bg-ink text-white text-[10px] px-2 py-1 font-bold">RECOMMENDED</div>}
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 pr-20">
                            <Zap size={18} className={`${idx === 0 ? 'fill-highlight text-ink' : 'text-gray-400'}`} /> 
                            {strategy.title || `Strategy ${idx + 1}`}
                        </h3>
                        <div className="text-sm text-gray-600 space-y-2 whitespace-pre-wrap font-serif leading-relaxed mb-6">
                            {strategy.content}
                        </div>
                        <Button 
                            size="md" 
                            fullWidth 
                            className="bg-ink text-white hover:bg-black"
                            onClick={() => handleSelectStrategy(strategy.title, strategy.content)}
                        >
                            {t('selectStrategy')}
                        </Button>
                   </div>
               )) : (
                   <div className="border border-ink bg-white p-5">
                       <pre className="whitespace-pre-wrap font-serif text-sm">{analysisResult}</pre>
                   </div>
               )}
             </div>
             
             <Button variant="secondary" fullWidth onClick={() => setStep(1)}>{t('back')}</Button>
          </div>
        )}
      </div>
    </div>
  );
};