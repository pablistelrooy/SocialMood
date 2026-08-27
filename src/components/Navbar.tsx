import React from 'react';
import { 
  Sparkles, 
  Wine, 
  MessageCircle, 
  Crown, 
  User, 
  Smartphone, 
  MapPin,
  Flame
} from 'lucide-react';
import { MembershipTier } from '../types';

interface NavbarProps {
  activeTab: 'swipe' | 'events' | 'chats' | 'membership' | 'profile';
  onTabChange: (tab: 'swipe' | 'events' | 'chats' | 'membership' | 'profile') => void;
  membershipTier: MembershipTier;
  unreadCount: number;
  onOpenAndroidDocs: () => void;
  matchesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  membershipTier,
  unreadCount,
  onOpenAndroidDocs,
  matchesCount
}) => {
  const getMembershipBadge = () => {
    switch (membershipTier) {
      case 'VIP_ALL_ACCESS':
        return {
          label: 'Socio VIP Viña',
          classes: 'bg-[#1A1A1A] text-white border border-[#1A1A1A]'
        };
      case 'CLUB_VIÑA':
        return {
          label: 'Club Viña',
          classes: 'bg-[#E67E22] text-white'
        };
      default:
        return {
          label: 'Pase Free',
          classes: 'bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4]'
        };
    }
  };

  const badge = getMembershipBadge();

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCFB]/95 backdrop-blur-md border-b border-[#EBE8E4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          
          {/* Logo & City Tag */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => onTabChange('swipe')}>
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105">
              <span className="font-serif italic font-bold text-lg text-[#E67E22]">V</span>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif italic text-2xl font-normal tracking-tight text-[#1A1A1A]">
                  Viña<span className="not-italic text-[#E67E22]">.Social</span>
                </span>
                <span className="hidden sm:inline-block text-[9px] uppercase font-bold tracking-[0.2em] px-2 py-0.5 rounded-full bg-[#F7F3F0] text-[#666666] border border-[#EBE8E4]">
                  Club de Amigos
                </span>
              </div>
              <div className="flex items-center text-[10px] uppercase tracking-wider text-[#8A8A8A] font-medium mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E67E22] mr-1.5 animate-pulse"></span>
                <span>Viña del Mar, Chile</span>
                <span className="mx-1.5 text-[#EBE8E4]">•</span>
                <span className="text-[#1A1A1A] font-semibold">19°C Reñaca</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#F7F3F0] p-1 rounded-full border border-[#EBE8E4]">
            <button
              id="nav-tab-swipe"
              onClick={() => onTabChange('swipe')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-bold transition-all ${
                activeTab === 'swipe'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A] hover:bg-white/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Descubrir</span>
            </button>

            <button
              id="nav-tab-events"
              onClick={() => onTabChange('events')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-bold transition-all ${
                activeTab === 'events'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A] hover:bg-white/60'
              }`}
            >
              <Wine className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>Eventos en Bares</span>
              <span className="px-1.5 py-0.2 text-[9px] font-bold rounded-full bg-[#E67E22]/15 text-[#E67E22]">4</span>
            </button>

            <button
              id="nav-tab-chats"
              onClick={() => onTabChange('chats')}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-bold transition-all ${
                activeTab === 'chats'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A] hover:bg-white/60'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Matches & Chat</span>
              {unreadCount > 0 && (
                <span className="w-4 h-4 flex items-center justify-center text-[9px] font-bold rounded-full bg-[#E67E22] text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              id="nav-tab-membership"
              onClick={() => onTabChange('membership')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-bold transition-all ${
                activeTab === 'membership'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A] hover:bg-white/60'
              }`}
            >
              <Crown className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>Club Viña</span>
            </button>

            <button
              id="nav-tab-profile"
              onClick={() => onTabChange('profile')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-bold transition-all ${
                activeTab === 'profile'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A] hover:bg-white/60'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Perfil</span>
            </button>
          </nav>

          {/* Right Actions: Membership Status & Android API Connect */}
          <div className="flex items-center space-x-2.5">
            <button
              id="btn-android-api-docs"
              onClick={onOpenAndroidDocs}
              title="Ver API REST y Conexión para futura App Android"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-bold bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4] hover:bg-[#EBE8E4] transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#E67E22]" />
              <span className="hidden sm:inline">Android API</span>
            </button>

            <button
              id="btn-membership-pill"
              onClick={() => onTabChange('membership')}
              className={`text-[10px] uppercase tracking-[0.15em] font-bold px-3.5 py-1.5 rounded-full cursor-pointer transition-transform hover:scale-105 flex items-center gap-1.5 ${badge.classes}`}
            >
              <Crown className="w-3 h-3" />
              <span>{badge.label}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FDFCFB]/95 backdrop-blur-lg border-t border-[#EBE8E4] px-3 py-2">
        <div className="flex items-center justify-around">
          <button
            onClick={() => onTabChange('swipe')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg ${
              activeTab === 'swipe' ? 'text-[#E67E22] font-bold' : 'text-[#8A8A8A]'
            }`}
          >
            <Sparkles className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] uppercase tracking-wider">Descubrir</span>
          </button>

          <button
            onClick={() => onTabChange('events')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg ${
              activeTab === 'events' ? 'text-[#E67E22] font-bold' : 'text-[#8A8A8A]'
            }`}
          >
            <Wine className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] uppercase tracking-wider">Bares</span>
          </button>

          <button
            onClick={() => onTabChange('chats')}
            className={`relative flex flex-col items-center py-1 px-2 rounded-lg ${
              activeTab === 'chats' ? 'text-[#E67E22] font-bold' : 'text-[#8A8A8A]'
            }`}
          >
            <MessageCircle className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] uppercase tracking-wider">Matches</span>
            {unreadCount > 0 && (
              <span className="absolute top-0 right-1 w-2 h-2 rounded-full bg-[#E67E22]"></span>
            )}
          </button>

          <button
            onClick={() => onTabChange('membership')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg ${
              activeTab === 'membership' ? 'text-[#E67E22] font-bold' : 'text-[#8A8A8A]'
            }`}
          >
            <Crown className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] uppercase tracking-wider">Club</span>
          </button>

          <button
            onClick={() => onTabChange('profile')}
            className={`flex flex-col items-center py-1 px-2 rounded-lg ${
              activeTab === 'profile' ? 'text-[#E67E22] font-bold' : 'text-[#8A8A8A]'
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[9px] uppercase tracking-wider">Perfil</span>
          </button>
        </div>
      </div>
    </header>
  );
};
