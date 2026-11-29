import React, { useState } from 'react';
import { generateReply } from '../services/geminiService';
import { Message } from '../types';
import { Button } from './Button';
import { Star, Send, X, MessageSquare } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MagazineHeader } from './MagazineHeader';
import { useBrand } from '../contexts/BrandContext';

interface SocialEngageProps {
  onBack: () => void;
}

export const SocialEngage: React.FC<SocialEngageProps> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const { currentBrand } = useBrand();
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Use brand messages
  const messages = currentBrand?.mockMessages || [];

  const handleGenerateReply = async (msg: Message) => {
    setIsGenerating(true);
    const reply = await generateReply(msg.content, msg.sentiment, language);
    setReplyDraft(reply);
    setIsGenerating(false);
  };

  return (
    <div className="h-full bg-paper flex flex-col pb-20 relative">
      <MagazineHeader 
        title={t('inbox')} 
        onBack={onBack}
        rightContent={<div className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">{messages.length} {t('new')}</div>}
      />

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            onClick={() => { setSelectedMessage(msg); setReplyDraft(''); }}
            className={`p-5 border bg-white transition-all cursor-pointer group hover:shadow-monocle-sm ${selectedMessage?.id === msg.id ? 'border-ink bg-stone/20' : 'border-gray-200'}`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-serif font-bold text-base flex items-center gap-2">
                @{msg.user} 
                {msg.isLead && <Star size={12} className="text-highlight fill-highlight" />}
              </span>
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wide border border-gray-200 px-1">{msg.platform}</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed font-sans">{msg.content}</p>
            {msg.sentiment === 'negative' && (
               <div className="mt-3 inline-block bg-red-50 text-red-600 text-[10px] font-bold px-2 py-1 uppercase">
                  {t('highPriority')}
               </div>
            )}
          </div>
        ))}
      </div>

      {/* Reply Sheet */}
      {selectedMessage && (
        <div className="absolute inset-0 z-30 flex items-end sm:items-center justify-center bg-ink/50 backdrop-blur-sm">
          <div className="bg-paper w-full sm:w-[90%] sm:max-h-[80%] flex flex-col border-t-2 sm:border-2 border-ink shadow-2xl animate-slide-up">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
              <div>
                <h3 className="font-serif font-bold text-lg">{t('replyTo')} <span className="underline">@{selectedMessage.user}</span></h3>
                <p className="text-[10px] font-mono text-gray-500 uppercase mt-1">{t('sentiment')}: {selectedMessage.sentiment}</p>
              </div>
              <button onClick={() => setSelectedMessage(null)} className="p-2 hover:bg-stone transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto bg-stone/10">
               <div className="bg-white border border-gray-200 p-4 mb-6 italic text-gray-500 font-serif text-sm border-l-4 border-gray-400">
                  "{selectedMessage.content}"
               </div>

               {!replyDraft ? (
                  <div className="text-center py-8">
                     <MessageSquare className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                     <p className="text-sm font-serif text-gray-500 mb-6">{t('aiDraftPrompt')}</p>
                     <Button 
                        onClick={() => handleGenerateReply(selectedMessage)} 
                        disabled={isGenerating}
                        className="bg-ink text-white"
                      >
                        {isGenerating ? t('drafting') : t('generateAiReply')}
                     </Button>
                  </div>
               ) : (
                  <div>
                    <textarea 
                      value={replyDraft} 
                      onChange={(e) => setReplyDraft(e.target.value)}
                      className="w-full h-40 p-4 bg-white border border-ink font-serif text-base leading-relaxed focus:ring-0 outline-none resize-none shadow-inner"
                    ></textarea>
                  </div>
               )}
            </div>

            <div className="p-4 border-t border-ink bg-paper">
               <Button fullWidth disabled={!replyDraft} className="flex items-center justify-center gap-2">
                  <Send size={16} /> {t('sendReply')}
               </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};