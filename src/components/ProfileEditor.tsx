import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Wine, 
  Sparkles, 
  ShieldCheck, 
  Crown, 
  Save, 
  Check, 
  Plus, 
  X,
  QrCode,
  Flame,
  Music
} from 'lucide-react';
import { UserProfile, SocialIntent, MembershipTier } from '../types';

interface ProfileEditorProps {
  currentUser: UserProfile;
  onSaveProfile: (updated: Partial<UserProfile>) => void;
  onOpenMembership: () => void;
}

const AVAILABLE_INTERESTS = [
  'Cerveza Artesanal', 'Fotografía', 'Música Indie', 'Trekking Dunas', 
  'Coctelería de Autor', 'Padel', 'Cafeterías Bonitas', 'Surf & Playa',
  'Board Games', 'Running Costanera', 'Vinos Chilenos', 'Música en Vivo',
  'Gastronomía Marina', 'Cine Arte', 'Networking Creativo', 'Salir de Fiesta'
];

const AVAILABLE_BARS = [
  'Bar 2 Poniente', 'Journal Bar Viña', 'BocaMara Reñaca', 'Valparaíso Brewing Co',
  'Terraza 8 Norte', 'La Verbena Viña', 'El Irlandés Viña', 'Sunset Bar Miramar'
];

export const ProfileEditor: React.FC<ProfileEditorProps> = ({
  currentUser,
  onSaveProfile,
  onOpenMembership
}) => {
  const [formData, setFormData] = useState<UserProfile>({ ...currentUser });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showDigitalCard, setShowDigitalCard] = useState(false);

  const handleToggleInterest = (interest: string) => {
    setFormData(prev => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists ? prev.interests.filter(i => i !== interest) : [...prev.interests, interest]
      };
    });
  };

  const handleToggleBar = (bar: string) => {
    setFormData(prev => {
      const exists = prev.favoriteBars.includes(bar);
      return {
        ...prev,
        favoriteBars: exists ? prev.favoriteBars.filter(b => b !== bar) : [...prev.favoriteBars, bar]
      };
    });
  };

  const handleSave = () => {
    onSaveProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 space-y-8">
      
      {/* Top Banner & Profile Digital Pass */}
      <div className="bg-[#1A1A1A] text-white rounded-3xl p-6 sm:p-8 border border-[#1A1A1A] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-5">
          <img
            src={formData.avatar}
            alt={formData.name}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-[#E67E22] shadow-sm"
          />
          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-2xl sm:text-3xl font-serif italic text-white">{formData.name}, <span className="not-italic font-sans text-base text-[#A3A3A3]">{formData.age}</span></h1>
              {formData.verified && (
                <ShieldCheck className="w-5 h-5 text-emerald-400" title="Verificado" />
              )}
            </div>
            <p className="text-xs text-[#A3A3A3] flex items-center gap-1 mt-1 font-normal">
              <MapPin className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>{formData.locationSector}</span>
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E67E22] text-white flex items-center gap-1">
                <Crown className="w-3 h-3" />
                {formData.membershipTier.replace('_', ' ')}
              </span>
              <span className="text-[11px] text-[#A3A3A3] font-medium">
                ★ Reputación: {formData.stats.reputationScore}%
              </span>
            </div>
          </div>
        </div>

        {/* Digital Membership QR Pass Button */}
        <button
          onClick={() => setShowDigitalCard(!showDigitalCard)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider text-[11px] border border-white/15 transition-colors"
        >
          <QrCode className="w-4 h-4 text-[#E67E22]" />
          <span>{showDigitalCard ? 'Ocultar Credencial' : 'Credencial de Bares'}</span>
        </button>
      </div>

      {/* Digital QR Pass Drawer */}
      {showDigitalCard && (
        <div className="bg-[#1A1A1A] p-1 rounded-3xl border border-[#EBE8E4] shadow-xl max-w-sm mx-auto">
          <div className="bg-[#1A1A1A] text-white p-6 rounded-[22px] text-center space-y-4">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#E67E22]">
              <span className="flex items-center gap-1">
                <Wine className="w-4 h-4" />
                ViñaSocial Pass
              </span>
              <span>Viña del Mar</span>
            </div>

            <div className="bg-white p-4 rounded-2xl inline-block shadow-md">
              {/* QR Mockup */}
              <div className="w-36 h-36 bg-[#1A1A1A] rounded-xl flex flex-col items-center justify-center text-white text-center p-2">
                <QrCode className="w-16 h-16 text-[#E67E22] mb-1" />
                <span className="text-[9px] font-mono text-[#A3A3A3] uppercase tracking-wider">SCAN EN BARRA</span>
                <span className="text-[8px] font-mono text-[#E67E22] font-bold">VIÑA-SOC-{formData.id}</span>
              </div>
            </div>

            <div>
              <h3 className="font-serif italic text-xl text-white">{formData.name}</h3>
              <p className="text-xs text-[#E67E22] font-bold uppercase tracking-wider mt-0.5">Membresía {formData.membershipTier}</p>
              <p className="text-[11px] text-[#A3A3A3] mt-1.5 font-normal">Válido en Bar 2 Poniente, Journal, BocaMara y Valpo Brewing</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Form */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EBE8E4] shadow-xs space-y-6">
        <h2 className="text-2xl font-serif italic text-[#1A1A1A] border-b border-[#EBE8E4] pb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-[#E67E22]" />
          <span>Datos de tu Perfil de Amistad</span>
        </h2>

        {savedSuccess && (
          <div className="p-3 bg-[#F7F3F0] border border-[#1A1A1A] text-[#1A1A1A] rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Perfil actualizado exitosamente.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-1.5">Nombre Completo:</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-xs font-normal text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-1.5">Edad:</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
              className="w-full p-3 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-xs font-normal text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-1.5">Profesión u Ocupación:</label>
            <input
              type="text"
              value={formData.profession}
              onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-xs font-normal text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-1.5">Sector en Viña del Mar:</label>
            <input
              type="text"
              value={formData.locationSector}
              onChange={(e) => setFormData({ ...formData, locationSector: e.target.value })}
              className="w-full p-3 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-xs font-normal text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-1.5">Sobre Ti (Bio):</label>
          <textarea
            rows={3}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full p-3 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-xs font-normal text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A] leading-relaxed"
          />
        </div>

        {/* Social Intent */}
        <div>
          <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-1.5">¿Qué buscas en ViñaSocial?</label>
          <select
            value={formData.socialIntent}
            onChange={(e) => setFormData({ ...formData, socialIntent: e.target.value as SocialIntent })}
            className="w-full p-3 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-xs font-semibold text-[#1A1A1A]"
          >
            <option value="AMISTAD">Solo Amigos (Hacer nuevos grupos)</option>
            <option value="SALIR_DE_FIESTA">Salir de Fiesta & Previas</option>
            <option value="BAR_HOPPING">Rutas de Bares & Cervezas</option>
            <option value="NETWORKING_CREATIVO">Networking & Proyectos</option>
            <option value="EVENTUALMENTE_PAREJA">Amigos / Eventualmente Pareja</option>
            <option value="PLANES_TRANQUIS">Planes Tranquis & Café</option>
          </select>
        </div>

        {/* Interests selector */}
        <div>
          <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-2.5">Tus Aficiones & Gustos:</label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_INTERESTS.map((interest) => {
              const isSelected = formData.interests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => handleToggleInterest(interest)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#1A1A1A] text-white shadow-xs'
                      : 'bg-[#F7F3F0] text-[#666666] border border-[#EBE8E4] hover:bg-[#EBE8E4] hover:text-[#1A1A1A]'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        {/* Favorite Bars in Viña */}
        <div>
          <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-2.5">Tus Bares Favoritos en Viña del Mar:</label>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_BARS.map((bar) => {
              const isSelected = formData.favoriteBars.includes(bar);
              return (
                <button
                  key={bar}
                  type="button"
                  onClick={() => handleToggleBar(bar)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#E67E22] text-white shadow-xs'
                      : 'bg-[#F7F3F0] text-[#666666] border border-[#EBE8E4] hover:bg-[#EBE8E4] hover:text-[#1A1A1A]'
                  }`}
                >
                  <Wine className="w-3.5 h-3.5" />
                  {bar}
                </button>
              );
            })}
          </div>
        </div>

        {/* Icebreaker Question */}
        <div>
          <label className="block text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A] mb-1.5">Tu Pregunta Rompehielos del Perfil:</label>
          <input
            type="text"
            value={formData.icebreakerQuestion || ''}
            onChange={(e) => setFormData({ ...formData, icebreakerQuestion: e.target.value })}
            placeholder="Ej: ¿Tu bar predilecto para conversar o bailar en Viña?"
            className="w-full p-3 rounded-xl border border-[#EBE8E4] bg-[#FDFCFB] text-xs font-normal text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
          />
        </div>

        {/* Save button */}
        <div className="pt-4 border-t border-[#EBE8E4] flex justify-end">
          <button
            id="btn-save-profile"
            onClick={handleSave}
            className="px-6 py-3 rounded-full bg-[#1A1A1A] text-white font-bold uppercase tracking-wider text-xs hover:bg-black transition-all flex items-center gap-2 shadow-xs"
          >
            <Save className="w-4 h-4" />
            <span>Guardar Cambios</span>
          </button>
        </div>

      </div>

    </div>
  );
};
