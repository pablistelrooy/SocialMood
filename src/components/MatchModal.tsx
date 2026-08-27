import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Wine, 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  MapPin,
  Flame,
  Check
} from 'lucide-react';
import { MatchRecord, UserProfile } from '../types';

interface MatchModalProps {
  match: MatchRecord | null;
  currentUser: UserProfile;
  onClose: () => void;
  onGoToChat: (matchId: string, initialMessage?: string) => void;
}

export const MatchModal: React.FC<MatchModalProps> = ({
  match,
  currentUser,
  onClose,
  onGoToChat
}) => {
  const [customText, setCustomText] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiGeneratedIcebreaker, setAiGeneratedIcebreaker] = useState<string | null>(null);

  useEffect(() => {
    if (match) {
      // Fire celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      setAiGeneratedIcebreaker(match.aiIcebreakerPrompt || null);
    }
  }, [match]);

  if (!match) return null;

  const handleGenerateAiIcebreaker = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/ai/icebreaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUserId: match.profile.id })
      });
      const data = await res.json();
      if (data.success && data.icebreaker) {
        setAiGeneratedIcebreaker(data.icebreaker);
        setCustomText(data.icebreaker);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSend = () => {
    const textToSend = customText || aiGeneratedIcebreaker || `¡Hola ${match.profile.name}! ¡Qué buena que hicimos match en ViñaSocial! ¿Vamos a tomar algo a ${match.sharedFavoriteBars[0] || 'un bar'}?`;
    onGoToChat(match.id, textToSend);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-[#1A1A1A] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#333333] text-center overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#8A8A8A] hover:text-white p-1.5 rounded-full bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Tag */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#E67E22] border border-white/10 text-[10px] font-bold tracking-[0.2em] uppercase mb-3">
            <Wine className="w-3.5 h-3.5" />
            <span>Nuevo Match de Amistad</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif italic font-normal tracking-tight text-white leading-tight">
            ¡Tú y {match.profile.name} conectaron!
          </h2>

          <p className="text-xs sm:text-sm text-[#A3A3A3] mt-1.5 font-normal">
            Ambos buscan planes en Viña del Mar y comparten gustos afines.
          </p>

          {/* Connected Avatars */}
          <div className="flex items-center justify-center gap-4 my-6">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-white shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider text-[#A3A3A3] border border-[#333333]">
                Tú
              </span>
            </div>

            <div className="w-10 h-10 rounded-full bg-[#E67E22] flex items-center justify-center text-white shadow-md">
              <Wine className="w-5 h-5" />
            </div>

            <div className="relative">
              <img
                src={match.profile.avatar}
                alt={match.profile.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-[#E67E22] shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-[#1A1A1A] text-[9px] font-bold uppercase tracking-wider text-[#E67E22] border border-[#333333]">
                {match.profile.name.split(' ')[0]}
              </span>
            </div>
          </div>

          {/* Common Ground Highlights */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-left mb-4 space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E67E22]">
              <Sparkles className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>Coincidencias en Viña:</span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {match.commonInterests.map((interest) => (
                <span key={interest} className="px-3 py-1 rounded-full bg-white/10 text-white border border-white/10 text-xs font-normal">
                  {interest}
                </span>
              ))}
              {match.sharedFavoriteBars.map((bar) => (
                <span key={bar} className="px-3 py-1 rounded-full bg-[#E67E22]/20 text-[#E67E22] border border-[#E67E22]/30 text-xs font-medium flex items-center gap-1">
                  <Wine className="w-3 h-3" />
                  {bar}
                </span>
              ))}
            </div>
          </div>

          {/* AI Icebreaker Card / Quick Sender */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-left mb-6 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A3A3A3] flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-[#E67E22]" />
                <span>Rompehielo sugerido con IA:</span>
              </span>

              <button
                onClick={handleGenerateAiIcebreaker}
                disabled={isGeneratingAi}
                className="text-[10px] text-[#E67E22] hover:underline uppercase tracking-wider font-bold flex items-center gap-1"
              >
                {isGeneratingAi ? 'Pensando...' : 'Generar otro'}
              </button>
            </div>

            <p className="text-xs text-[#D4D4D4] italic bg-black/40 p-3 rounded-xl border border-white/5 font-normal leading-relaxed">
              "{aiGeneratedIcebreaker || `¡Hola ${match.profile.name}! Noté que a los dos nos gusta salir por el Poniente en Viña. ¿Te tinca ir a tomar algo este fin de semana?`}"
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              id="btn-match-start-chat"
              onClick={handleSend}
              className="flex-1 py-3 px-5 rounded-full font-bold uppercase tracking-wider text-xs bg-[#E67E22] text-white hover:bg-[#d4701a] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Abrir Chat & Saludar</span>
            </button>

            <button
              id="btn-match-keep-swiping"
              onClick={onClose}
              className="py-3 px-5 rounded-full font-bold uppercase tracking-wider text-xs bg-white/10 text-[#D4D4D4] hover:bg-white/20 transition-colors"
            >
              Seguir descubriendo
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
