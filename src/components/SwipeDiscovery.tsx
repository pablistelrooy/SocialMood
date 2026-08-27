import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { 
  X, 
  Heart, 
  Zap, 
  MapPin, 
  Sparkles, 
  Wine, 
  Music, 
  HelpCircle, 
  ShieldCheck, 
  RotateCcw, 
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Info,
  Calendar,
  Coffee
} from 'lucide-react';
import { UserProfile, SocialIntent } from '../types';

interface SwipeDiscoveryProps {
  profiles: UserProfile[];
  currentUser: UserProfile;
  onSwipe: (targetUserId: string, action: 'LIKE' | 'PASS' | 'SUPER_LIKE') => void;
  onResetDeck: () => void;
  onSelectEventView: () => void;
  onOpenProfileDetail: (profile: UserProfile) => void;
  selectedSector: string;
  onSectorChange: (sector: string) => void;
  selectedIntent: string;
  onIntentChange: (intent: string) => void;
}

export const SwipeDiscovery: React.FC<SwipeDiscoveryProps> = ({
  profiles,
  currentUser,
  onSwipe,
  onResetDeck,
  onSelectEventView,
  onOpenProfileDetail,
  selectedSector,
  onSectorChange,
  selectedIntent,
  onIntentChange
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  // Active top card
  const activeProfile = profiles[currentIndex];

  const handleCardSwipe = (action: 'LIKE' | 'PASS' | 'SUPER_LIKE') => {
    if (!activeProfile) return;
    onSwipe(activeProfile.id, action);
    setCurrentIndex(prev => prev + 1);
    setPhotoIndex(0);
  };

  const nextPhoto = (e: React.MouseEvent, total: number) => {
    e.stopPropagation();
    setPhotoIndex(prev => (prev + 1) % total);
  };

  const prevPhoto = (e: React.MouseEvent, total: number) => {
    e.stopPropagation();
    setPhotoIndex(prev => (prev - 1 + total) % total);
  };

  const getIntentBadge = (intent: SocialIntent) => {
    switch (intent) {
      case 'AMISTAD':
        return { label: 'Solo Amistad', bg: 'bg-[#F7F3F0] text-[#1A1A1A] border-[#EBE8E4]' };
      case 'SALIR_DE_FIESTA':
        return { label: 'Salir de Fiesta', bg: 'bg-[#1A1A1A] text-white border-[#1A1A1A]' };
      case 'BAR_HOPPING':
        return { label: 'Ruta de Bares', bg: 'bg-[#E67E22] text-white border-[#E67E22]' };
      case 'NETWORKING_CREATIVO':
        return { label: 'Networking', bg: 'bg-[#F7F3F0] text-[#1A1A1A] border-[#EBE8E4]' };
      case 'EVENTUALMENTE_PAREJA':
        return { label: 'Amigos / Pareja', bg: 'bg-[#1A1A1A] text-white border-[#1A1A1A]' };
      default:
        return { label: 'Planes Tranquis', bg: 'bg-[#F7F3F0] text-[#1A1A1A] border-[#EBE8E4]' };
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-4 sm:py-6 flex flex-col items-center">
      
      {/* Top Filter and Info Bar */}
      <div className="w-full flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A8A8A]">
            Descubriendo en Viña
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4]">
            {profiles.length - currentIndex > 0 ? `${profiles.length - currentIndex} perfiles cerca` : '0 disponibles'}
          </span>
        </div>

        <button
          id="btn-toggle-filters"
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
            showFilters || selectedSector !== 'ALL' || selectedIntent !== 'ALL'
              ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
              : 'bg-white border-[#EBE8E4] text-[#1A1A1A] hover:bg-[#F7F3F0]'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filtros</span>
          {(selectedSector !== 'ALL' || selectedIntent !== 'ALL') && (
            <span className="w-2 h-2 rounded-full bg-[#E67E22]"></span>
          )}
        </button>
      </div>

      {/* Filter Dropdowns Drawer */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="w-full bg-white rounded-3xl border border-[#EBE8E4] p-5 mb-4 shadow-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] text-[#666666] mb-1.5">Sector en Viña del Mar:</label>
              <select
                value={selectedSector}
                onChange={(e) => {
                  onSectorChange(e.target.value);
                  setCurrentIndex(0);
                }}
                className="w-full p-2.5 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-[#1A1A1A] font-medium focus:ring-1 focus:ring-[#1A1A1A] focus:outline-none"
              >
                <option value="ALL">Todos los sectores de Viña</option>
                <option value="Poniente">Sector Poniente (1 a 8 Poniente)</option>
                <option value="Reñaca">Reñaca / Costa</option>
                <option value="San Martín">San Martín / 1 a 14 Norte</option>
                <option value="Cerro Castillo">Cerro Castillo / Caleta Abarca</option>
              </select>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] text-[#666666] mb-1.5">Intención Social:</label>
              <select
                value={selectedIntent}
                onChange={(e) => {
                  onIntentChange(e.target.value);
                  setCurrentIndex(0);
                }}
                className="w-full p-2.5 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-[#1A1A1A] font-medium focus:ring-1 focus:ring-[#1A1A1A] focus:outline-none"
              >
                <option value="ALL">Cualquier intención</option>
                <option value="AMISTAD">Solo Amigos (Hacer grupito)</option>
                <option value="SALIR_DE_FIESTA">Salir de Fiesta & Bares</option>
                <option value="BAR_HOPPING">Ruta de Bares & Cervezas</option>
                <option value="NETWORKING_CREATIVO">Networking & Emprendimiento</option>
                <option value="EVENTUALMENTE_PAREJA">Amigos / Posible Pareja</option>
              </select>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Tinder Card Deck Area */}
      <div className="relative w-full h-[580px] sm:h-[620px] flex items-center justify-center">
        <AnimatePresence>
          {activeProfile ? (
            <motion.div
              key={activeProfile.id}
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, transition: { duration: 0.2 } }}
              className="absolute inset-0 bg-white rounded-3xl overflow-hidden shadow-md border border-[#EBE8E4] flex flex-col select-none"
            >
              {/* Photo Area with carousel and badges */}
              <div className="relative h-[65%] w-full bg-[#1A1A1A] overflow-hidden">
                <img
                  src={activeProfile.photos[photoIndex] || activeProfile.avatar}
                  alt={activeProfile.name}
                  className="w-full h-full object-cover"
                />

                {/* Photo Gradient Overlay for Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                {/* Photo navigation buttons */}
                {activeProfile.photos.length > 1 && (
                  <>
                    <button
                      onClick={(e) => prevPhoto(e, activeProfile.photos.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/70 transition-colors backdrop-blur-xs"
                      title="Foto anterior"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => nextPhoto(e, activeProfile.photos.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/70 transition-colors backdrop-blur-xs"
                      title="Foto siguiente"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Photo Dots Indicators */}
                    <div className="absolute top-4 inset-x-0 flex justify-center gap-1.5 z-10">
                      {activeProfile.photos.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 rounded-full transition-all ${
                            i === photoIndex ? 'w-6 bg-white' : 'w-2 bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 z-10">
                  {activeProfile.membershipTier === 'VIP_ALL_ACCESS' && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1A1A1A] text-[#E67E22] border border-white/20 backdrop-blur-sm shadow-xs">
                      👑 VIP VIÑA
                    </span>
                  )}
                  {activeProfile.membershipTier === 'CLUB_VIÑA' && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E67E22] text-white shadow-xs">
                      🍸 CLUB VIÑA
                    </span>
                  )}
                </div>

                <div className="absolute top-4 right-4 z-10">
                  {(() => {
                    const badge = getIntentBadge(activeProfile.socialIntent);
                    return (
                      <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border backdrop-blur-md ${badge.bg}`}>
                        {badge.label}
                      </span>
                    );
                  })()}
                </div>

                {/* Overlay Name, Age, Location and Sector with Editorial Serif */}
                <div className="absolute bottom-4 inset-x-5 text-white z-10">
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-3xl sm:text-4xl font-serif italic tracking-tight font-normal">
                      {activeProfile.name}, <span className="not-italic font-sans text-2xl sm:text-3xl font-light">{activeProfile.age}</span>
                    </h2>
                    {activeProfile.verified && (
                      <ShieldCheck className="w-5 h-5 text-emerald-400 fill-emerald-400/20" title="Perfil Verificado ViñaSocial" />
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#EBE8E4] font-medium flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E67E22] shrink-0" />
                    <span>{activeProfile.locationSector}</span>
                    <span className="mx-1 text-white/40">•</span>
                    <span>{activeProfile.profession}</span>
                  </p>
                </div>
              </div>

              {/* Card Bottom Content (Bio, Common Hobbies, Favorite Bars in Viña) */}
              <div className="flex-1 p-5 bg-[#FDFCFB] overflow-y-auto space-y-4">
                
                {/* Short Bio */}
                <p className="text-xs sm:text-sm text-[#333333] leading-relaxed font-normal">
                  "{activeProfile.bio}"
                </p>

                {/* Common Interests / Aficiones */}
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A8A8A] mb-2">
                    <Sparkles className="w-3 h-3 text-[#E67E22]" />
                    <span>Aficiones & Gustos</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProfile.interests.map((interest) => {
                      const isCommon = currentUser.interests.includes(interest);
                      return (
                        <span
                          key={interest}
                          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 transition-colors ${
                            isCommon
                              ? 'bg-[#1A1A1A] text-white'
                              : 'bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4]'
                          }`}
                        >
                          {isCommon && <Sparkles className="w-3 h-3 text-[#E67E22]" />}
                          {interest}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Bares Favoritos en Viña del Mar */}
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A8A8A] mb-2">
                    <Wine className="w-3 h-3 text-[#E67E22]" />
                    <span>Bares Favoritos en Viña</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProfile.favoriteBars.map((bar) => {
                      const isCommon = currentUser.favoriteBars.includes(bar);
                      return (
                        <span
                          key={bar}
                          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                            isCommon
                              ? 'bg-[#E67E22] text-white'
                              : 'bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4]'
                          }`}
                        >
                          <Wine className="w-3 h-3" />
                          {bar}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Trago Favorito & Pregunta Rompehielos */}
                {activeProfile.icebreakerQuestion && (
                  <div className="bg-[#F7F3F0] border border-[#EBE8E4] rounded-2xl p-3 text-xs text-[#1A1A1A]">
                    <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#E67E22] mb-1">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Pregunta para romper el hielo:</span>
                    </div>
                    <p className="italic text-[#333333]">"{activeProfile.icebreakerQuestion}"</p>
                  </div>
                )}

              </div>
            </motion.div>
          ) : (
            /* Empty State when Deck is Complete */
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full bg-white rounded-3xl p-8 border border-[#EBE8E4] text-center shadow-md flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#F7F3F0] text-[#E67E22] flex items-center justify-center border border-[#EBE8E4]">
                <Wine className="w-7 h-7" />
              </div>

              <div>
                <h3 className="text-2xl font-serif italic text-[#1A1A1A]">¡Viste todos los perfiles de hoy!</h3>
                <p className="text-xs sm:text-sm text-[#666666] mt-2 max-w-sm leading-relaxed">
                  Pronto se sumarán más miembros de Viña del Mar y Reñaca. Mientras tanto, puedes revisar los próximos eventos en bares o reiniciar la baraja.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 w-full pt-2">
                <button
                  id="btn-reset-deck"
                  onClick={() => {
                    onResetDeck();
                    setCurrentIndex(0);
                  }}
                  className="flex-1 py-3 px-4 rounded-full font-bold uppercase tracking-wider text-xs bg-[#1A1A1A] text-white hover:bg-black transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Explorar de nuevo</span>
                </button>

                <button
                  id="btn-go-to-events"
                  onClick={onSelectEventView}
                  className="flex-1 py-3 px-4 rounded-full font-bold uppercase tracking-wider text-xs bg-[#E67E22] text-white hover:bg-[#d4701a] transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Ver eventos en Bares</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Swipe Action Buttons (Editorial Minimalist Style) */}
      {activeProfile && (
        <div className="flex items-center justify-center gap-5 sm:gap-7 mt-5 w-full">
          {/* Pass / Dislike */}
          <button
            id="btn-swipe-pass"
            onClick={() => handleCardSwipe('PASS')}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-[#1A1A1A] border border-[#EBE8E4] shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 hover:bg-[#F7F3F0]"
            title="Pasar perfil"
          >
            <X className="w-6 h-6 stroke-[2]" />
          </button>

          {/* Super Like / Invitar a un Bar */}
          <button
            id="btn-swipe-super"
            onClick={() => handleCardSwipe('SUPER_LIKE')}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1A1A1A] text-white shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 hover:bg-black"
            title="¡Super Amigo! Invitar directamente a un bar"
          >
            <Zap className="w-5 h-5 fill-current text-[#E67E22]" />
          </button>

          {/* Like / Match de Amigos */}
          <button
            id="btn-swipe-like"
            onClick={() => handleCardSwipe('LIKE')}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#E67E22] text-white shadow-md shadow-[#E67E22]/20 flex items-center justify-center transition-all hover:scale-105 active:scale-95 hover:bg-[#d4701a]"
            title="¡Hacer Match de Amigo!"
          >
            <Heart className="w-6 h-6 fill-current stroke-none" />
          </button>
        </div>
      )}

      {/* Footer Hint */}
      <p className="text-[10px] uppercase tracking-wider text-[#8A8A8A] font-medium text-center mt-3">
        Toca los botones o desliza para conectar con amigos en Viña del Mar
      </p>

    </div>
  );
};
