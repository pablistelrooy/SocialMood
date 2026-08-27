import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  Wine, 
  ShieldCheck, 
  CheckCircle, 
  Sparkles,
  PartyPopper,
  Crown
} from 'lucide-react';
import { BarEvent, MembershipTier, UserProfile } from '../types';

interface EventDetailModalProps {
  event: BarEvent | null;
  currentUser: UserProfile;
  onClose: () => void;
  onRsvp: (eventId: string, status: 'GOING' | 'INTERESTED' | 'NOT_GOING') => void;
  onOpenMembership: () => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  currentUser,
  onClose,
  onRsvp,
  onOpenMembership
}) => {
  if (!event) return null;

  const isFreeForUser = currentUser.membershipTier !== 'FREE' || event.freeForMembers;
  const isGoing = event.userRsvpStatus === 'GOING';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#EBE8E4] flex flex-col max-h-[90vh]"
        >
          {/* Header Image with Overlays */}
          <div className="relative h-60 sm:h-68 w-full bg-[#1A1A1A] shrink-0">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white bg-black/60 hover:bg-black/80 p-2 rounded-full backdrop-blur-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-5 inset-x-6 text-white">
              <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] bg-[#E67E22] text-white mb-2 inline-block">
                {event.category.replace('_', ' ')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif italic text-white leading-tight">{event.title}</h2>
              <p className="text-xs sm:text-sm text-[#EBE8E4] font-normal flex items-center gap-1.5 mt-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E67E22] shrink-0" />
                <span>{event.barName} ({event.barAddress})</span>
              </p>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#1A1A1A] bg-[#FDFCFB]">
            
            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F7F3F0] p-4 rounded-2xl border border-[#EBE8E4] text-xs">
              <div>
                <span className="block font-bold text-[#8A8A8A] uppercase tracking-wider text-[10px]">Fecha & Hora</span>
                <span className="font-medium text-[#1A1A1A] flex items-center gap-1 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E67E22]" />
                  {event.date}
                </span>
              </div>

              <div>
                <span className="block font-bold text-[#8A8A8A] uppercase tracking-wider text-[10px]">Sector</span>
                <span className="font-medium text-[#1A1A1A] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E67E22]" />
                  {event.sector}
                </span>
              </div>

              <div>
                <span className="block font-bold text-[#8A8A8A] uppercase tracking-wider text-[10px]">Asistencia</span>
                <span className="font-medium text-[#1A1A1A] flex items-center gap-1 mt-0.5">
                  <Users className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  {event.attendeesCount} / {event.maxCapacity}
                </span>
              </div>

              <div>
                <span className="block font-bold text-[#8A8A8A] uppercase tracking-wider text-[10px]">Precio Membresía</span>
                <span className="font-bold text-[#E67E22] flex items-center gap-1 mt-0.5">
                  <Crown className="w-3.5 h-3.5 text-[#E67E22]" />
                  {event.freeForMembers ? 'GRATIS' : `$${event.memberPriceCLP.toLocaleString('es-CL')}`}
                </span>
              </div>
            </div>

            {/* Membership Value Banner */}
            <div className="p-4 rounded-2xl bg-[#1A1A1A] text-white flex items-center justify-between gap-4 border border-[#333333]">
              <div className="text-xs">
                <span className="font-serif italic text-sm text-[#E67E22] flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-[#E67E22]" />
                  Beneficio de Membresía ViñaSocial
                </span>
                <p className="mt-0.5 text-[#A3A3A3] font-normal">
                  {currentUser.membershipTier !== 'FREE'
                    ? `¡Tu pase ${currentUser.membershipTier} te da acceso liberado y trago de cortesía!`
                    : `Precio general: $${event.priceCLP.toLocaleString('es-CL')} CLP. Con membresía entras GRATIS.`}
                </p>
              </div>

              {currentUser.membershipTier === 'FREE' && (
                <button
                  onClick={onOpenMembership}
                  className="px-3.5 py-1.5 rounded-full bg-[#E67E22] text-white font-bold uppercase tracking-wider text-[11px] hover:bg-[#d4701a] transition-colors shrink-0"
                >
                  Membresías
                </button>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A8A8A] mb-2">Acerca del Encuentro</h3>
              <p className="text-sm text-[#4A4A4A] leading-relaxed font-normal">{event.description}</p>
            </div>

            {/* Perks included */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A8A8A] mb-2">Qué incluye tu asistencia:</h3>
              <ul className="space-y-2">
                {event.perks.map((perk, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-medium text-[#1A1A1A]">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Attendees preview */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A8A8A] mb-2">
                Miembros que asistirán ({event.attendeesCount})
              </h3>
              <div className="flex flex-wrap gap-2">
                {event.attendeesPreview.map((att) => (
                  <div key={att.id} className="flex items-center gap-2 bg-[#F7F3F0] border border-[#EBE8E4] px-3 py-1 rounded-full text-xs font-medium text-[#1A1A1A]">
                    <img src={att.avatar} alt={att.name} className="w-5 h-5 rounded-full object-cover" />
                    <span>{att.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dress code & Host */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-t border-[#EBE8E4] pt-4">
              <div>
                <span className="font-bold text-[10px] uppercase tracking-wider text-[#8A8A8A]">Dress code sugerido:</span>
                <p className="text-[#1A1A1A] font-medium mt-0.5">{event.dressCode}</p>
              </div>
              <div>
                <span className="font-bold text-[10px] uppercase tracking-wider text-[#8A8A8A]">Anfitrión / Coordinador:</span>
                <p className="text-[#1A1A1A] font-medium mt-0.5">{event.hostName}</p>
              </div>
            </div>

          </div>

          {/* Modal Footer Actions */}
          <div className="p-4 bg-[#F7F3F0] border-t border-[#EBE8E4] flex items-center justify-between gap-3">
            <div>
              <span className="block text-[10px] uppercase font-bold text-[#8A8A8A]">Tu Estado</span>
              <span className="text-xs font-bold text-[#1A1A1A]">
                {isGoing ? '✓ Asistencia Confirmada' : 'Aún no confirmado'}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onRsvp(event.id, isGoing ? 'NOT_GOING' : 'GOING')}
                className={`px-5 py-2.5 rounded-full font-bold uppercase tracking-wider text-xs transition-all flex items-center gap-2 ${
                  isGoing
                    ? 'bg-white border border-[#EBE8E4] text-[#1A1A1A] hover:bg-[#EBE8E4]'
                    : 'bg-[#1A1A1A] text-white hover:bg-black shadow-xs'
                }`}
              >
                <PartyPopper className="w-4 h-4" />
                <span>{isGoing ? 'Cancelar Asistencia' : 'Confirmar Asistencia'}</span>
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
