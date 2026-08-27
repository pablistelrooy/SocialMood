import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Wine, 
  Crown, 
  Sparkles, 
  CheckCircle, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  PartyPopper
} from 'lucide-react';
import { BarEvent, BarVenue, UserProfile } from '../types';

interface EventsViewProps {
  events: BarEvent[];
  venues: BarVenue[];
  currentUser: UserProfile;
  onSelectEvent: (event: BarEvent) => void;
  onRsvp: (eventId: string, status: 'GOING' | 'INTERESTED' | 'NOT_GOING') => void;
  onOpenMembership: () => void;
}

export const EventsView: React.FC<EventsViewProps> = ({
  events,
  venues,
  currentUser,
  onSelectEvent,
  onRsvp,
  onOpenMembership
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredEvents = selectedCategory === 'ALL'
    ? events
    : events.filter(e => e.category === selectedCategory);

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'SPEED_FRIENDING':
        return { label: 'Speed-Friending', bg: 'bg-[#1A1A1A] text-white border-[#1A1A1A]' };
      case 'SUNSET_PARTY':
        return { label: 'Sunset Party', bg: 'bg-[#E67E22] text-white border-[#E67E22]' };
      case 'PUB_CRAWL':
        return { label: 'Pub Crawl', bg: 'bg-[#F7F3F0] text-[#1A1A1A] border-[#EBE8E4]' };
      case 'NOCHE_TRIVIA':
        return { label: 'Noche de Trivia', bg: 'bg-[#1A1A1A] text-white border-[#1A1A1A]' };
      default:
        return { label: 'Mixer Social', bg: 'bg-[#F7F3F0] text-[#1A1A1A] border-[#EBE8E4]' };
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-8">
      
      {/* Header with Editorial Presentation */}
      <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 sm:p-10 border border-[#1A1A1A] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#E67E22] border border-white/15 text-[10px] uppercase font-bold tracking-[0.2em]">
            <Wine className="w-3.5 h-3.5" />
            <span>Encuentros Sociales en Viña del Mar</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic tracking-tight font-normal leading-tight">
            Conoce amigos en los mejores bares de la costa
          </h1>
          <p className="text-xs sm:text-sm text-[#A3A3A3] font-normal leading-relaxed">
            Asiste a mixers, speed-friendings, rutas de bares y sunsets exclusivos. Eventos moderados con dinámicas creadas para romper el hielo y entablar nuevas amistades reales.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-xs shrink-0 max-w-xs w-full">
          <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[#E67E22] mb-1.5 text-[11px]">
            <Crown className="w-4 h-4" />
            <span>Membresía Club Viña</span>
          </div>
          <p className="text-[#A3A3A3] text-xs mb-4 leading-relaxed font-normal">
            {currentUser.membershipTier !== 'FREE'
              ? `Tu membresía actual (${currentUser.membershipTier}) incluye accesos liberados y tragos de bienvenida.`
              : 'Únete al Club Viña para ingresar gratis a 2 eventos mensuales y obtener descuentos permanentes.'}
          </p>
          {currentUser.membershipTier === 'FREE' ? (
            <button
              onClick={onOpenMembership}
              className="w-full py-2.5 px-4 rounded-full bg-[#E67E22] text-white font-bold uppercase tracking-wider text-[11px] hover:bg-[#d4701a] transition-all shadow-sm"
            >
              Activar Membresía ($12.990)
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <CheckCircle className="w-4 h-4" />
              Membresía Activa
            </span>
          )}
        </div>
      </div>

      {/* Categories Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'ALL', label: 'Todos los Eventos' },
          { id: 'SPEED_FRIENDING', label: 'Speed-Friending' },
          { id: 'SUNSET_PARTY', label: 'Sunset en Terrazas' },
          { id: 'PUB_CRAWL', label: 'Rutas de Bares' },
          { id: 'NOCHE_TRIVIA', label: 'Noches de Trivia' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedCategory(tab.id)}
            className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold whitespace-nowrap transition-all ${
              selectedCategory === tab.id
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'bg-white text-[#666666] border border-[#EBE8E4] hover:bg-[#F7F3F0] hover:text-[#1A1A1A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((event) => {
          const badge = getCategoryBadge(event.category);
          const isGoing = event.userRsvpStatus === 'GOING';
          const isFreeForMe = currentUser.membershipTier !== 'FREE' || event.freeForMembers;

          return (
            <div
              key={event.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EBE8E4] shadow-xs hover:shadow-md transition-all flex flex-col group"
            >
              {/* Event Image Banner */}
              <div className="relative h-52 w-full bg-[#1A1A1A] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                {/* Top Category Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border backdrop-blur-md ${badge.bg}`}>
                    {badge.label}
                  </span>
                  {event.freeForMembers && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E67E22] text-white shadow-xs flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      GRATIS SOCIOS
                    </span>
                  )}
                </div>

                {/* Bar location bottom overlay with serif headline */}
                <div className="absolute bottom-4 inset-x-5 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#E67E22] font-semibold">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{event.barName} • {event.sector}</span>
                  </div>
                  <h3 className="text-2xl font-serif italic font-normal leading-tight text-white mt-1 group-hover:underline decoration-1 underline-offset-4">
                    {event.title}
                  </h3>
                </div>
              </div>

              {/* Body details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-[#FDFCFB]">
                
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm text-[#444444] leading-relaxed line-clamp-2">
                    {event.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs font-semibold text-[#666666]">
                    <span className="flex items-center gap-1.5 text-[#1A1A1A]">
                      <Calendar className="w-3.5 h-3.5 text-[#E67E22]" />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1.5 text-[#666666]">
                      <Users className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      {event.attendeesCount} inscritos
                    </span>
                  </div>

                  {/* Attendees avatar row */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="flex -space-x-2">
                      {event.attendeesPreview.slice(0, 4).map((att) => (
                        <img
                          key={att.id}
                          src={att.avatar}
                          alt={att.name}
                          className="w-7 h-7 rounded-full border-2 border-white object-cover"
                          title={att.name}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#8A8A8A] font-medium">
                      +{Math.max(0, event.attendeesCount - 4)} miembros confirmados
                    </span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-[#EBE8E4] flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[9px] uppercase font-bold tracking-wider text-[#8A8A8A]">Entrada</span>
                    <span className="text-xs font-bold text-[#1A1A1A]">
                      {isFreeForMe ? 'GRATIS (Club Viña)' : `$${event.priceCLP.toLocaleString('es-CL')} CLP`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectEvent(event)}
                      className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-[#1A1A1A] bg-[#F7F3F0] hover:bg-[#EBE8E4] transition-colors"
                    >
                      Detalle
                    </button>

                    <button
                      onClick={() => onRsvp(event.id, isGoing ? 'NOT_GOING' : 'GOING')}
                      className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                        isGoing
                          ? 'bg-[#1A1A1A] text-white shadow-xs'
                          : 'bg-[#E67E22] text-white hover:bg-[#d4701a] shadow-sm'
                      }`}
                    >
                      {isGoing ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Asistiendo</span>
                        </>
                      ) : (
                        <>
                          <PartyPopper className="w-3.5 h-3.5" />
                          <span>Asistir</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Partner Bares de Viña del Mar Showcase */}
      <div className="bg-[#F7F3F0] rounded-3xl p-6 sm:p-8 border border-[#EBE8E4] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h2 className="text-2xl font-serif italic text-[#1A1A1A] flex items-center gap-2">
              <Wine className="w-5 h-5 text-[#E67E22]" />
              <span>Bares Asociados en Viña del Mar</span>
            </h2>
            <p className="text-xs text-[#666666] mt-1 font-normal">
              Sedes oficiales de encuentro de ViñaSocial con beneficios exclusivos para miembros.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {venues.map((venue) => (
            <div key={venue.id} className="bg-white rounded-2xl p-4 border border-[#EBE8E4] shadow-xs flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <img src={venue.image} alt={venue.name} className="w-full h-32 rounded-xl object-cover" />
                <div>
                  <h3 className="font-bold text-sm text-[#1A1A1A]">{venue.name}</h3>
                  <p className="text-[11px] text-[#8A8A8A] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#E67E22] shrink-0" />
                    <span>{venue.address}</span>
                  </p>
                </div>
                <p className="text-xs text-[#666666] font-normal leading-relaxed">{venue.vibe}</p>
              </div>

              <div className="bg-[#F7F3F0] p-2.5 rounded-xl border border-[#EBE8E4] text-[11px] text-[#1A1A1A] font-semibold flex items-center gap-1.5">
                <span className="text-[#E67E22]">★</span>
                <span>{venue.discountWithMembership}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
