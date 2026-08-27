import React, { useState } from 'react';
import { 
  Crown, 
  Check, 
  Wine, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  HelpCircle,
  PartyPopper,
  Calendar,
  Gift
} from 'lucide-react';
import { MembershipPlan, MembershipTier, UserProfile } from '../types';

interface MembershipViewProps {
  plans: MembershipPlan[];
  currentUser: UserProfile;
  onUpgradeTier: (tier: MembershipTier) => void;
}

export const MembershipView: React.FC<MembershipViewProps> = ({
  plans,
  currentUser,
  onUpgradeTier
}) => {
  const [upgradedSuccess, setUpgradedSuccess] = useState<string | null>(null);

  const handleSelectTier = (tier: MembershipTier) => {
    onUpgradeTier(tier);
    setUpgradedSuccess(`¡Has activado tu Pase ${tier}! Disfruta de todos tus beneficios en bares de Viña.`);
    setTimeout(() => setUpgradedSuccess(null), 4000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 space-y-12">
      
      {/* Hero Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3F0] text-[#E67E22] border border-[#EBE8E4] text-[10px] font-bold uppercase tracking-[0.2em]">
          <Crown className="w-3.5 h-3.5" />
          <span>Membresías ViñaSocial</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-[#1A1A1A] tracking-tight font-normal leading-tight">
          Sal a bares, conoce amigos y disfruta la costa
        </h1>
        <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-normal">
          Tu membresía te permite asistir a mixers y speed-friendings en bares seleccionados de Viña del Mar, con tragos de bienvenida y beneficios permanentes.
        </p>
      </div>

      {/* Success Notification Alert */}
      {upgradedSuccess && (
        <div className="p-4 bg-[#F7F3F0] border border-[#1A1A1A] rounded-2xl text-[#1A1A1A] text-xs font-bold uppercase tracking-wider flex items-center gap-2 justify-center shadow-xs">
          <PartyPopper className="w-4 h-4 text-[#E67E22]" />
          <span>{upgradedSuccess}</span>
        </div>
      )}

      {/* Membership Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => {
          const isCurrent = currentUser.membershipTier === plan.id;
          const isPopular = plan.popular;

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                isPopular
                  ? 'bg-[#1A1A1A] text-white shadow-xl border border-[#1A1A1A]'
                  : 'bg-white text-[#1A1A1A] border border-[#EBE8E4] shadow-xs'
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3.5 inset-x-0 flex justify-center">
                  <span className="px-4 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] bg-[#E67E22] text-white shadow-sm">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <h3 className={`text-2xl font-serif italic ${isPopular ? 'text-white' : 'text-[#1A1A1A]'}`}>{plan.name}</h3>
                  <p className={`text-xs mt-1 font-normal ${isPopular ? 'text-[#A3A3A3]' : 'text-[#666666]'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Price tag */}
                <div className="pt-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-serif italic font-normal">
                      ${plan.priceCLP.toLocaleString('es-CL')}
                    </span>
                    <span className={`text-[11px] uppercase tracking-wider font-semibold ${isPopular ? 'text-[#A3A3A3]' : 'text-[#8A8A8A]'}`}>
                      CLP / {plan.period}
                    </span>
                  </div>
                </div>

                {/* Features list */}
                <div className={`space-y-2.5 pt-4 border-t ${isPopular ? 'border-white/10' : 'border-[#EBE8E4]'}`}>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isPopular ? 'text-[#E67E22]' : 'text-[#8A8A8A]'}`}>
                    Incluye:
                  </span>
                  <ul className="space-y-2 text-xs">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 font-normal">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? 'text-[#E67E22]' : 'text-[#1A1A1A]'}`} />
                        <span className={isPopular ? 'text-[#D4D4D4]' : 'text-[#444444]'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bar Perks */}
                <div className="space-y-2 pt-2">
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isPopular ? 'text-[#E67E22]' : 'text-[#E67E22]'}`}>
                    Beneficios en Bares:
                  </span>
                  <ul className="space-y-1.5 text-xs">
                    {plan.barPerks.map((bp, i) => (
                      <li key={i} className="flex items-center gap-2 font-medium">
                        <Wine className="w-3.5 h-3.5 text-[#E67E22] shrink-0" />
                        <span className={isPopular ? 'text-[#D4D4D4]' : 'text-[#666666]'}>{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  onClick={() => handleSelectTier(plan.id)}
                  disabled={isCurrent}
                  className={`w-full py-3 px-4 rounded-full font-bold uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-2 ${
                    isCurrent
                      ? 'bg-[#F7F3F0] text-[#8A8A8A] border border-[#EBE8E4] cursor-default'
                      : isPopular
                      ? 'bg-[#E67E22] text-white hover:bg-[#d4701a] shadow-sm'
                      : 'bg-[#1A1A1A] text-white hover:bg-black'
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Plan Actual</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>{plan.id === 'FREE' ? 'Elegir Gratuito' : 'Activar Membresía'}</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Partner Bars Benefits Summary Section */}
      <div className="bg-[#F7F3F0] rounded-3xl p-6 sm:p-10 border border-[#EBE8E4] space-y-6">
        <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] flex items-center gap-2.5">
          <Gift className="w-5 h-5 text-[#E67E22]" />
          <span>¿Cómo funciona tu membresía en Viña?</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#666666]">
          <div className="bg-white p-5 rounded-2xl border border-[#EBE8E4] space-y-2">
            <span className="font-serif italic text-lg text-[#1A1A1A] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4] flex items-center justify-center text-xs not-italic font-sans font-bold">1</span>
              Muestra tu App
            </span>
            <p className="text-xs text-[#666666] leading-relaxed font-normal">
              Al llegar a bares como Bar 2 Poniente o Journal, presenta tu carnet digital de miembro en la app para validar tu trago de cortesía o descuento.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EBE8E4] space-y-2">
            <span className="font-serif italic text-lg text-[#1A1A1A] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4] flex items-center justify-center text-xs not-italic font-sans font-bold">2</span>
              Eventos Exclusivos
            </span>
            <p className="text-xs text-[#666666] leading-relaxed font-normal">
              Confirma tu asistencia con 1 toque a los Speed-Friendings y mixers sin pagar entrada adicional por ser socio del Club Viña.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#EBE8E4] space-y-2">
            <span className="font-serif italic text-lg text-[#1A1A1A] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4] flex items-center justify-center text-xs not-italic font-sans font-bold">3</span>
              Cancela cuando quieras
            </span>
            <p className="text-xs text-[#666666] leading-relaxed font-normal">
              Sin compromisos de permanencia. Puedes gestionar tu suscripción directamente desde los ajustes de tu perfil en cualquier momento.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
