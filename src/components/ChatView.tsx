import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Sparkles, 
  Wine, 
  Bot, 
  MapPin, 
  Calendar, 
  Check, 
  Smile, 
  Info,
  Flame,
  Clock,
  ShieldCheck,
  ChevronLeft
} from 'lucide-react';
import { MatchRecord, ChatMessage, UserProfile, BarVenue, BarEvent } from '../types';

interface ChatViewProps {
  matches: MatchRecord[];
  activeMatchId: string | null;
  onSelectMatch: (matchId: string) => void;
  currentUser: UserProfile;
  venues: BarVenue[];
  events: BarEvent[];
}

export const ChatView: React.FC<ChatViewProps> = ({
  matches,
  activeMatchId,
  onSelectMatch,
  currentUser,
  venues,
  events
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [showBarInviteModal, setShowBarInviteModal] = useState(false);
  const [selectedBarForInvite, setSelectedBarForInvite] = useState<string>('Bar 2 Poniente');
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Active match object
  const activeMatch = matches.find(m => m.id === activeMatchId) || matches[0];

  // Fetch messages when active match changes
  useEffect(() => {
    if (activeMatch) {
      fetch(`/api/messages/${activeMatch.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.messages) {
            setMessages(data.messages);
          }
        })
        .catch(err => console.error(err));
    }
  }, [activeMatchId, activeMatch?.id]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (customText?: string, eventInviteData?: any) => {
    const textToSend = customText !== undefined ? customText : inputText;
    if (!textToSend.trim() && !eventInviteData) return;
    if (!activeMatch) return;

    try {
      const res = await fetch(`/api/messages/${activeMatch.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textToSend,
          type: eventInviteData ? 'EVENT_INVITE' : 'TEXT',
          eventInviteData
        })
      });
      const data = await res.json();
      if (data.success && data.message) {
        setMessages(prev => [...prev, data.message]);
        setInputText('');

        // Refresh messages after 1.5s for simulated bot reply
        setTimeout(() => {
          fetch(`/api/messages/${activeMatch.id}`)
            .then(r => r.json())
            .then(d => {
              if (d.success) setMessages(d.messages);
            });
        }, 1500);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerateAiIcebreaker = async () => {
    if (!activeMatch) return;
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/ai/icebreaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetUserId: activeMatch.profile.id })
      });
      const data = await res.json();
      if (data.success && data.icebreaker) {
        setInputText(data.icebreaker);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSendBarPlanInvite = async () => {
    if (!activeMatch) return;
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/ai/bar-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUserId: activeMatch.profile.id,
          barName: selectedBarForInvite
        })
      });
      const data = await res.json();
      if (data.success && data.plan) {
        const invitePayload = {
          eventId: `custom-${Date.now()}`,
          eventTitle: data.plan.title,
          barName: selectedBarForInvite,
          date: 'Este fin de semana'
        };
        const messageText = `🍸 ¡Hola! ¿Te tinca hacer este panorama en ${selectedBarForInvite}? "${data.plan.title}". Recomendación de trago: ${data.plan.recommendedDrink}.`;
        await handleSendMessage(messageText, invitePayload);
        setShowBarInviteModal(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-4 sm:py-6">
      <div className="bg-white rounded-3xl border border-[#EBE8E4] shadow-xs overflow-hidden flex h-[720px]">
        
        {/* Left Sidebar: Matches List & Conversations */}
        <div className={`w-full md:w-80 lg:w-96 border-r border-[#EBE8E4] flex flex-col bg-[#FDFCFB] ${
          mobileShowChat ? 'hidden md:flex' : 'flex'
        }`}>
          
          {/* Matches Horizontal Story Bubbles */}
          <div className="p-4 border-b border-[#EBE8E4] bg-white">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A8A8A] mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E67E22]" />
              <span>Nuevos Matches ({matches.length})</span>
            </h2>

            <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
              {matches.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    onSelectMatch(m.id);
                    setMobileShowChat(true);
                  }}
                  className="flex flex-col items-center shrink-0 group focus:outline-none"
                >
                  <div className={`relative p-0.5 rounded-full transition-transform group-hover:scale-105 ${
                    activeMatch?.id === m.id
                      ? 'bg-[#1A1A1A]'
                      : 'bg-[#EBE8E4]'
                  }`}>
                    <img
                      src={m.profile.avatar}
                      alt={m.profile.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white"
                    />
                    {m.unreadCount ? (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#E67E22] rounded-full border-2 border-white"></span>
                    ) : null}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#1A1A1A] mt-1.5 max-w-[60px] truncate">
                    {m.profile.name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#EBE8E4]/60">
            <div className="p-3 bg-[#F7F3F0] text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A8A8A]">
              Conversaciones Activas
            </div>

            {matches.map((m) => {
              const isSelected = activeMatch?.id === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    onSelectMatch(m.id);
                    setMobileShowChat(true);
                  }}
                  className={`w-full p-4 flex items-center gap-3 text-left transition-colors ${
                    isSelected ? 'bg-[#F7F3F0] border-r-4 border-[#1A1A1A]' : 'hover:bg-[#F7F3F0]/60 bg-white'
                  }`}
                >
                  <img
                    src={m.profile.avatar}
                    alt={m.profile.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-[#1A1A1A] truncate">
                        {m.profile.name}
                      </h4>
                      <span className="text-[10px] text-[#8A8A8A] shrink-0 font-medium">
                        {m.lastMessageTime || m.matchedAt}
                      </span>
                    </div>
                    <p className="text-xs text-[#666666] truncate mt-0.5 font-normal">
                      {m.lastMessage || '¡Han hecho match! Toca para saludar.'}
                    </p>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-[#E67E22] font-semibold truncate">
                      <Wine className="w-3 h-3 text-[#E67E22] shrink-0" />
                      <span>{m.sharedFavoriteBars[0] || 'Bar 2 Poniente'}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

        {/* Right Pane: Active Conversation */}
        {activeMatch ? (
          <div className={`flex-1 flex flex-col bg-white ${
            !mobileShowChat ? 'hidden md:flex' : 'flex'
          }`}>
            
            {/* Chat Top Header */}
            <div className="p-4 border-b border-[#EBE8E4] flex items-center justify-between bg-white z-10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileShowChat(false)}
                  className="md:hidden p-1.5 rounded-lg text-[#1A1A1A] hover:bg-[#F7F3F0]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <img
                  src={activeMatch.profile.avatar}
                  alt={activeMatch.profile.name}
                  className="w-10 h-10 rounded-full object-cover"
                />

                <div>
                  <div className="flex items-baseline gap-1.5">
                    <h3 className="font-serif italic text-lg text-[#1A1A1A]">
                      {activeMatch.profile.name}, <span className="not-italic font-sans text-xs text-[#8A8A8A]">{activeMatch.profile.age}</span>
                    </h3>
                    {activeMatch.profile.verified && (
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    )}
                  </div>
                  <p className="text-[10px] uppercase tracking-wider text-[#8A8A8A] flex items-center gap-1 font-medium">
                    <MapPin className="w-3 h-3 text-[#E67E22]" />
                    <span>{activeMatch.profile.locationSector}</span>
                    <span>•</span>
                    <span className="text-[#1A1A1A] font-semibold">{activeMatch.commonInterests[0] || 'Amistad'}</span>
                  </p>
                </div>
              </div>

              {/* Action Button: Proponer Salida a Bar */}
              <button
                onClick={() => setShowBarInviteModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4] hover:bg-[#1A1A1A] hover:text-white transition-colors"
              >
                <Wine className="w-3.5 h-3.5 text-[#E67E22]" />
                <span className="hidden sm:inline">Invitar a un Bar</span>
                <span className="sm:hidden">Bar</span>
              </button>
            </div>

            {/* Common Ground Quick Bar */}
            <div className="px-4 py-2 bg-[#FDFCFB] border-b border-[#EBE8E4] flex items-center justify-between text-xs text-[#666666]">
              <div className="flex items-center gap-2 truncate">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#8A8A8A]">Intereses comunes:</span>
                <span className="truncate text-[#1A1A1A] text-xs font-medium">
                  {activeMatch.commonInterests.join(', ')} • {activeMatch.sharedFavoriteBars.join(', ')}
                </span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#FDFCFB]">
              
              {/* Match initiation banner */}
              <div className="text-center my-2">
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#F7F3F0] text-[#1A1A1A] border border-[#EBE8E4] text-[10px] uppercase tracking-wider font-semibold">
                  Match de amistad en Viña del Mar
                </span>
              </div>

              {messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;

                if (msg.type === 'EVENT_INVITE') {
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className="max-w-sm bg-white border border-[#EBE8E4] rounded-3xl p-5 shadow-xs text-left space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E67E22]">
                          <Wine className="w-4 h-4" />
                          <span>Invitación a Bar en Viña</span>
                        </div>
                        <h4 className="font-serif italic text-lg text-[#1A1A1A]">{msg.eventInviteData?.eventTitle}</h4>
                        <p className="text-xs text-[#666666] leading-relaxed">{msg.text}</p>
                        <div className="pt-2 flex gap-2 border-t border-[#EBE8E4]">
                          <button
                            onClick={() => handleSendMessage("¡Me parece excelente plan! Nos vemos allá 🙌")}
                            className="flex-1 py-2 rounded-full bg-[#1A1A1A] text-white font-bold uppercase tracking-wider text-[10px] hover:bg-black transition-colors"
                          >
                            Aceptar salida
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-2.5 max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                      {!isMe && (
                        <img
                          src={msg.senderAvatar || activeMatch.profile.avatar}
                          alt={msg.senderName}
                          className="w-7 h-7 rounded-full object-cover shrink-0 mt-1"
                        />
                      )}
                      <div>
                        <div className={`p-3.5 rounded-2xl text-xs sm:text-sm font-normal leading-relaxed ${
                          isMe
                            ? 'bg-[#1A1A1A] text-white rounded-br-xs'
                            : 'bg-white text-[#1A1A1A] border border-[#EBE8E4] rounded-bl-xs'
                        }`}>
                          <p className="whitespace-pre-wrap">{msg.text}</p>
                        </div>
                        <span className={`block text-[9px] uppercase tracking-wider text-[#8A8A8A] mt-1 ${isMe ? 'text-right' : 'text-left'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input & AI Icebreaker Bar */}
            <div className="p-4 border-t border-[#EBE8E4] bg-white space-y-3">
              
              {/* AI Icebreaker Quick Action */}
              <div className="flex items-center justify-between">
                <button
                  id="btn-ai-icebreaker"
                  onClick={handleGenerateAiIcebreaker}
                  disabled={isGeneratingAi}
                  className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A] hover:text-[#E67E22] bg-[#F7F3F0] px-3 py-1.5 rounded-full border border-[#EBE8E4] transition-colors"
                >
                  <Bot className="w-3.5 h-3.5 text-[#E67E22]" />
                  <span>{isGeneratingAi ? 'Generando rompehielos con IA...' : '✨ Sugerir Rompehielo Chileno con IA'}</span>
                </button>

                <span className="text-[10px] uppercase tracking-wider text-[#8A8A8A] hidden sm:inline font-medium">
                  Enter para enviar
                </span>
              </div>

              {/* Form Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Escribe un mensaje a ${activeMatch.profile.name.split(' ')[0]}...`}
                  className="flex-1 p-3 rounded-full border border-[#EBE8E4] bg-[#FDFCFB] text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                />

                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-3 rounded-full bg-[#1A1A1A] text-white font-bold hover:bg-black disabled:opacity-40 transition-all shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

            </div>

          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8 text-center text-[#8A8A8A]">
            <div>
              <Wine className="w-12 h-12 mx-auto text-[#EBE8E4] mb-2" />
              <h3 className="font-serif italic text-lg text-[#1A1A1A]">Selecciona un match para comenzar a chatear</h3>
            </div>
          </div>
        )}

      </div>

      {/* Modal to Propose Bar Hangout */}
      {showBarInviteModal && activeMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 border border-[#EBE8E4] shadow-2xl text-[#1A1A1A] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif italic text-2xl text-[#1A1A1A] flex items-center gap-2">
                <Wine className="w-5 h-5 text-[#E67E22]" />
                <span>Invitar a un Bar en Viña</span>
              </h3>
              <button onClick={() => setShowBarInviteModal(false)} className="text-[#8A8A8A] hover:text-[#1A1A1A] font-bold">
                ✕
              </button>
            </div>

            <p className="text-xs text-[#666666] leading-relaxed">
              Selecciona uno de los bares de Viña del Mar y la IA de ViñaSocial diseñará un panorama personalizado para ambos:
            </p>

            <div className="space-y-1.5">
              <label className="block text-[10px] uppercase tracking-wider font-bold text-[#8A8A8A]">Elige el Bar:</label>
              <select
                value={selectedBarForInvite}
                onChange={(e) => setSelectedBarForInvite(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-[#EBE8E4] text-xs font-semibold bg-[#FDFCFB] text-[#1A1A1A]"
              >
                {venues.map((v) => (
                  <option key={v.id} value={v.name}>{v.name} ({v.sector})</option>
                ))}
              </select>
            </div>

            <div className="bg-[#F7F3F0] p-3 rounded-2xl border border-[#EBE8E4] text-xs text-[#1A1A1A]">
              <span className="font-bold uppercase tracking-wider text-[10px] text-[#E67E22] block mb-1">Beneficio Club Viña:</span>
              <p className="text-xs text-[#444444]">Trago de bienvenida 2x1 y mesa preferencial presentando tu membresía.</p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleSendBarPlanInvite}
                disabled={isGeneratingAi}
                className="flex-1 py-3 rounded-full bg-[#1A1A1A] text-white font-bold uppercase tracking-wider text-xs hover:bg-black transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#E67E22]" />
                <span>{isGeneratingAi ? 'Creando panorama...' : 'Generar Panorama & Enviar'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
