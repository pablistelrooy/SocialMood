import React, { useState } from 'react';
import { 
  X, 
  Smartphone, 
  Code2, 
  Check, 
  Copy, 
  Play, 
  Terminal, 
  Globe, 
  Layers, 
  Server
} from 'lucide-react';

interface AndroidApiModalProps {
  onClose: () => void;
}

export const AndroidApiModal: React.FC<AndroidApiModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'endpoints' | 'kotlin' | 'tester'>('endpoints');
  const [testEndpoint, setTestEndpoint] = useState('/api/profiles');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isLoadingTest, setIsLoadingTest] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const endpointsList = [
    { method: 'GET', path: '/api/me', desc: 'Obtiene el perfil del usuario activo (nombre, bio, fotos, aficiones, bares).' },
    { method: 'PUT', path: '/api/me', desc: 'Actualiza datos, aficiones y bares favoritos en Viña.' },
    { method: 'GET', path: '/api/profiles?sector=Poniente', desc: 'Feed de perfiles estilo Tinder con filtros de sector e intención.' },
    { method: 'POST', path: '/api/swipe', desc: 'Registra un swipe { targetUserId, action: "LIKE"|"PASS"|"SUPER_LIKE" } y retorna si hubo match.' },
    { method: 'GET', path: '/api/matches', desc: 'Lista de matches confirmados y amigos conectados en Viña.' },
    { method: 'GET', path: '/api/events', desc: 'Calendario de eventos, speed-friendings y mixers en bares de Viña.' },
    { method: 'POST', path: '/api/events/:id/rsvp', desc: 'Confirma asistencia o canjea entrada gratuita con membresía.' },
    { method: 'GET', path: '/api/venues', desc: 'Bares asociados con promociones en Viña del Mar.' },
    { method: 'GET', path: '/api/memberships', desc: 'Planes y tarifas de membresías Club Viña.' },
    { method: 'GET', path: '/api/messages/:matchId', desc: 'Historial de mensajes de chat.' },
    { method: 'POST', path: '/api/messages/:matchId', desc: 'Envía un mensaje o invitación a un bar.' },
    { method: 'POST', path: '/api/ai/icebreaker', desc: 'Genera rompehielos con Inteligencia Artificial (Gemini).' }
  ];

  const sampleKotlinCode = `
// =======================================================
// ViñaSocial - Android Kotlin Client (Retrofit & Coroutines)
// Listo para usar en Jetpack Compose o XML
// =======================================================

package com.vinasocial.app.network

import com.google.gson.annotations.SerializedName
import retrofit2.Response
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import retrofit2.http.*

// 1. Data Models
data class UserProfile(
    val id: String,
    val name: String,
    val age: Int,
    val profession: String,
    val bio: String,
    val avatar: String,
    val photos: List<String>,
    val locationSector: String,
    val interests: List<String>,
    val favoriteBars: List<String>,
    val socialIntent: String,
    val membershipTier: String
)

data class BarEvent(
    val id: String,
    val title: String,
    val barName: String,
    val sector: String,
    val date: String,
    val priceCLP: Int,
    val freeForMembers: Boolean,
    val attendeesCount: Int
)

data class SwipeRequest(
    val targetUserId: String,
    val action: String // "LIKE", "PASS", "SUPER_LIKE"
)

data class SwipeResponse(
    val success: Boolean,
    val isMatch: Boolean,
    val message: String
)

// 2. Retrofit API Service
interface VinaSocialApiService {
    @GET("api/me")
    suspend fun getMyProfile(): Response<UserProfile>

    @GET("api/profiles")
    suspend fun getDiscoveryFeed(
        @Query("sector") sector: String? = null,
        @Query("intent") intent: String? = null
    ): Response<Map<String, Any>>

    @POST("api/swipe")
    suspend fun sendSwipe(
        @Body request: SwipeRequest
    ): Response<SwipeResponse>

    @GET("api/events")
    suspend fun getBarEvents(): Response<Map<String, Any>>

    @POST("api/events/{id}/rsvp")
    suspend fun rsvpEvent(
        @Path("id") eventId: String,
        @Body body: Map<String, String>
    ): Response<Map<String, Any>>

    @GET("api/matches")
    suspend fun getMatches(): Response<Map<String, Any>>
}

// 3. Network Singleton
object NetworkModule {
    private const val BASE_URL = "https://TU-DOMINIO-CLOUDRUN.app/"

    val apiService: VinaSocialApiService by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
            .create(VinaSocialApiService::class.java)
    }
}
  `.trim();

  const handleRunTest = async () => {
    setIsLoadingTest(true);
    try {
      const res = await fetch(testEndpoint);
      const data = await res.json();
      setTestResponse(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setTestResponse(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsLoadingTest(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(sampleKotlinCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="relative w-full max-w-4xl bg-[#1A1A1A] text-white rounded-3xl overflow-hidden shadow-2xl border border-[#333333] flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-[#333333] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 text-[#E67E22] border border-white/10 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-serif italic tracking-normal">ViñaSocial Android Integration Hub</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#E67E22] text-white">
                  REST API v1.0
                </span>
              </div>
              <p className="text-xs text-[#A3A3A3] mt-0.5 font-normal">
                Conecta tu futura aplicación móvil en Android (Kotlin / Compose) a este backend.
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-[#A3A3A3] hover:text-white rounded-full bg-white/5 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-[#333333] bg-[#141414]">
          <button
            onClick={() => setActiveTab('endpoints')}
            className={`pb-3 px-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 ${
              activeTab === 'endpoints'
                ? 'border-[#E67E22] text-[#E67E22]'
                : 'border-transparent text-[#8A8A8A] hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Endpoints REST ({endpointsList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('kotlin')}
            className={`pb-3 px-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 ${
              activeTab === 'kotlin'
                ? 'border-[#E67E22] text-[#E67E22]'
                : 'border-transparent text-[#8A8A8A] hover:text-white'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Código Kotlin / Retrofit</span>
          </button>

          <button
            onClick={() => setActiveTab('tester')}
            className={`pb-3 px-3 text-xs font-bold uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 ${
              activeTab === 'tester'
                ? 'border-[#E67E22] text-[#E67E22]'
                : 'border-transparent text-[#8A8A8A] hover:text-white'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Probador de API</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          
          {activeTab === 'endpoints' && (
            <div className="space-y-3">
              <p className="text-xs text-[#A3A3A3] font-normal">
                Todos los endpoints son completamente funcionales y devuelven respuestas en JSON estándar compatibles con Android:
              </p>

              <div className="grid grid-cols-1 gap-2.5">
                {endpointsList.map((ep, idx) => (
                  <div key={idx} className="bg-[#141414] p-3.5 rounded-2xl border border-[#2B2B2B] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-md font-mono font-bold text-[10px] ${
                        ep.method === 'GET' ? 'bg-white/10 text-white border border-white/15' : 'bg-[#E67E22]/20 text-[#E67E22] border border-[#E67E22]/30'
                      }`}>
                        {ep.method}
                      </span>
                      <span className="font-mono font-medium text-white">{ep.path}</span>
                    </div>
                    <span className="text-[#A3A3A3] text-[11px] sm:text-right max-w-sm font-normal">{ep.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'kotlin' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#A3A3A3] font-normal">
                  Copia esta interfaz Retrofit para integrarla en tu proyecto Android Studio:
                </span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E67E22] text-white font-bold uppercase tracking-wider text-xs hover:bg-[#d4701a] transition-colors"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? '¡Copiado!' : 'Copiar Kotlin'}</span>
                </button>
              </div>

              <pre className="bg-[#141414] p-4 rounded-2xl border border-[#2B2B2B] text-[11px] font-mono text-[#F7F3F0] overflow-x-auto leading-relaxed max-h-96">
                {sampleKotlinCode}
              </pre>
            </div>
          )}

          {activeTab === 'tester' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={testEndpoint}
                  onChange={(e) => setTestEndpoint(e.target.value)}
                  className="flex-1 p-2.5 rounded-xl bg-[#141414] border border-[#2B2B2B] text-xs text-white font-mono"
                >
                  <option value="/api/profiles">GET /api/profiles (Perfiles para Swipe)</option>
                  <option value="/api/events">GET /api/events (Eventos en Bares)</option>
                  <option value="/api/matches">GET /api/matches (Matches Confirmados)</option>
                  <option value="/api/venues">GET /api/venues (Bares Asociados Viña)</option>
                  <option value="/api/me">GET /api/me (Perfil Actual)</option>
                </select>

                <button
                  onClick={handleRunTest}
                  disabled={isLoadingTest}
                  className="px-5 py-2.5 rounded-full bg-[#E67E22] text-white font-bold uppercase tracking-wider text-xs hover:bg-[#d4701a] transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isLoadingTest ? 'Consultando...' : 'Probar Endpoint'}</span>
                </button>
              </div>

              {testResponse && (
                <div>
                  <span className="block text-[10px] font-bold text-[#8A8A8A] uppercase tracking-wider mb-1">
                    Respuesta JSON:
                  </span>
                  <pre className="bg-[#141414] p-4 rounded-2xl border border-[#2B2B2B] text-[11px] font-mono text-[#E67E22] overflow-x-auto max-h-80 leading-relaxed">
                    {testResponse}
                  </pre>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
