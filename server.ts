import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { 
  CURRENT_USER, 
  INITIAL_PROFILES, 
  BAR_VENUES, 
  UPCOMING_EVENTS, 
  MEMBERSHIP_PLANS, 
  INITIAL_MATCHES 
} from "./src/data/mockData";
import { UserProfile, BarEvent, MatchRecord, ChatMessage } from "./src/types";
import { generateIcebreaker, generateBarPlan } from "./server/gemini";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory persistent state during server runtime
  let currentUser: UserProfile = { ...CURRENT_USER };
  let profiles: UserProfile[] = [...INITIAL_PROFILES];
  let events: BarEvent[] = [...UPCOMING_EVENTS];
  let matches: MatchRecord[] = [...INITIAL_MATCHES];
  let messagesStore: Record<string, ChatMessage[]> = {
    'match-1': [
      {
        id: 'msg-1',
        matchId: 'match-1',
        senderId: 'p-valeria',
        senderName: 'Valeria Morales',
        senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
        text: '¡Hola Matías! Vi que te gusta Bar 2 Poniente y la fotografía, ¿vas al Speed-Friending del viernes?',
        timestamp: '18:45',
        type: 'TEXT'
      }
    ],
    'match-2': [
      {
        id: 'msg-2',
        matchId: 'match-2',
        senderId: 'p-ignacio',
        senderName: 'Ignacio Riquelme',
        senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        text: '¡Wena! ¿Te animas a la noche de trivia en Valpo Brewing? Faltan 2 personas para el equipo.',
        timestamp: 'Ayer',
        type: 'TEXT'
      }
    ],
    'match-3': [
      {
        id: 'msg-3',
        matchId: 'match-3',
        senderId: 'p-camila',
        senderName: 'Camila Sepúlveda',
        senderAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
        text: 'Siii, el sunset en Reñaca se viene tremendo este sábado con el DJ set 🌅',
        timestamp: 'Lun',
        type: 'TEXT'
      }
    ]
  };

  // Swiped users list (for discovery filtering)
  let swipedIds = new Set<string>(['p-valeria', 'p-ignacio', 'p-camila']);

  // ==========================================
  // REST API ENDPOINTS (FOR WEB & ANDROID APP)
  // ==========================================

  // 1. Health check & system status
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      appName: "ViñaSocial API",
      version: "1.0.0",
      location: "Viña del Mar, Chile",
      androidSupported: true,
      timestamp: new Date().toISOString()
    });
  });

  // 2. Current User Profile
  app.get("/api/me", (req, res) => {
    res.json({ success: true, user: currentUser });
  });

  app.put("/api/me", (req, res) => {
    const updates = req.body;
    currentUser = {
      ...currentUser,
      ...updates,
      stats: {
        ...currentUser.stats,
        ...(updates.stats || {})
      }
    };
    res.json({ success: true, user: currentUser, message: "Perfil actualizado correctamente." });
  });

  // 3. Profiles for Discovery (Tinder-style swipe feed)
  app.get("/api/profiles", (req, res) => {
    const { sector, intent, interest } = req.query;

    let available = profiles.filter(p => !swipedIds.has(p.id));

    if (sector && typeof sector === 'string' && sector !== 'ALL') {
      available = available.filter(p => p.locationSector.toLowerCase().includes(sector.toLowerCase()));
    }
    if (intent && typeof intent === 'string' && intent !== 'ALL') {
      available = available.filter(p => p.socialIntent === intent);
    }
    if (interest && typeof interest === 'string' && interest !== 'ALL') {
      available = available.filter(p => p.interests.some(i => i.toLowerCase().includes(interest.toLowerCase())));
    }

    res.json({
      success: true,
      count: available.length,
      profiles: available
    });
  });

  // 4. Swipe Action (Like / Pass / SuperFriend)
  app.post("/api/swipe", async (req, res) => {
    const { targetUserId, action } = req.body; // action: 'LIKE' | 'PASS' | 'SUPER_LIKE'

    if (!targetUserId) {
      return res.status(400).json({ success: false, error: "targetUserId is required" });
    }

    swipedIds.add(targetUserId);
    const targetProfile = profiles.find(p => p.id === targetUserId);

    if (!targetProfile) {
      return res.status(404).json({ success: false, error: "Profile not found" });
    }

    // Determine if it's a MATCH (Like/SuperLike triggers high match rate for lively demo)
    const isMatch = action === 'LIKE' || action === 'SUPER_LIKE';

    if (isMatch) {
      const commonInterests = targetProfile.interests.filter(i => 
        currentUser.interests.includes(i)
      );
      const sharedFavoriteBars = targetProfile.favoriteBars.filter(b => 
        currentUser.favoriteBars.includes(b)
      );

      // Generate AI icebreaker suggestion
      let icebreaker = `¡Coincidieron! Ambos disfrutan de ${commonInterests[0] || 'recorrer Viña del Mar'}.`;
      try {
        icebreaker = await generateIcebreaker(currentUser, targetProfile);
      } catch (err) {
        console.log("Icebreaker error", err);
      }

      const newMatch: MatchRecord = {
        id: `match-${Date.now()}`,
        userId: currentUser.id,
        profile: targetProfile,
        matchedAt: 'Recién ahora',
        unreadCount: 0,
        commonInterests: commonInterests.length > 0 ? commonInterests : [targetProfile.interests[0] || 'Salir a Bares'],
        sharedFavoriteBars: sharedFavoriteBars.length > 0 ? sharedFavoriteBars : [targetProfile.favoriteBars[0] || 'Bar 2 Poniente'],
        aiIcebreakerPrompt: icebreaker
      };

      matches.unshift(newMatch);
      currentUser.stats.matchesCount += 1;

      // Initialize chat room
      messagesStore[newMatch.id] = [
        {
          id: `msg-welcome-${Date.now()}`,
          matchId: newMatch.id,
          senderId: 'system',
          senderName: 'ViñaSocial',
          senderAvatar: '',
          text: `¡Han hecho Match de Amigos en Viña del Mar! 🍸 Ambos pueden sugerir un evento o bar para juntarse.`,
          timestamp: 'Ahora',
          type: 'ICEBREAKER'
        }
      ];

      return res.json({
        success: true,
        isMatch: true,
        match: newMatch,
        message: "¡Felicitaciones! Tienen un nuevo match de amistad en Viña."
      });
    }

    res.json({
      success: true,
      isMatch: false,
      message: "Swipe registrado."
    });
  });

  // 5. Matches List
  app.get("/api/matches", (req, res) => {
    res.json({
      success: true,
      count: matches.length,
      matches
    });
  });

  // 6. Reset Discovery Deck (helper for demo testing)
  app.post("/api/profiles/reset", (req, res) => {
    swipedIds.clear();
    res.json({ success: true, message: "Baraja de perfiles reiniciada para descubrir nuevamente." });
  });

  // 7. Bar Events & Mixers
  app.get("/api/events", (req, res) => {
    res.json({
      success: true,
      count: events.length,
      events
    });
  });

  app.post("/api/events/:id/rsvp", (req, res) => {
    const eventId = req.params.id;
    const { status } = req.body; // 'GOING' | 'INTERESTED' | 'NOT_GOING'

    const evIndex = events.findIndex(e => e.id === eventId);
    if (evIndex === -1) {
      return res.status(404).json({ success: false, error: "Evento no encontrado" });
    }

    const event = events[evIndex];
    const prevStatus = event.userRsvpStatus;
    event.userRsvpStatus = status;

    if (status === 'GOING' && prevStatus !== 'GOING') {
      event.attendeesCount += 1;
      currentUser.stats.eventsAttended += 1;
      // Add current user to attendee preview
      if (!event.attendeesPreview.some(a => a.id === currentUser.id)) {
        event.attendeesPreview.push({
          id: currentUser.id,
          name: currentUser.name,
          avatar: currentUser.avatar
        });
      }
    } else if (prevStatus === 'GOING' && status !== 'GOING') {
      event.attendeesCount = Math.max(0, event.attendeesCount - 1);
      currentUser.stats.eventsAttended = Math.max(0, currentUser.stats.eventsAttended - 1);
      event.attendeesPreview = event.attendeesPreview.filter(a => a.id !== currentUser.id);
    }

    res.json({
      success: true,
      event,
      userRsvpStatus: status,
      message: status === 'GOING' 
        ? `¡Confirmaste tu asistencia a ${event.title}! Tu entrada está registrada.`
        : "Estado de evento actualizado."
    });
  });

  // 8. Partner Bar Venues
  app.get("/api/venues", (req, res) => {
    res.json({
      success: true,
      venues: BAR_VENUES
    });
  });

  // 9. Memberships & Club Pass
  app.get("/api/memberships", (req, res) => {
    res.json({
      success: true,
      currentTier: currentUser.membershipTier,
      plans: MEMBERSHIP_PLANS
    });
  });

  app.post("/api/memberships/upgrade", (req, res) => {
    const { tier } = req.body;
    if (!['FREE', 'CLUB_VIÑA', 'VIP_ALL_ACCESS'].includes(tier)) {
      return res.status(400).json({ success: false, error: "Tier inválido" });
    }

    currentUser.membershipTier = tier;
    res.json({
      success: true,
      newTier: tier,
      message: `¡Membresía activada exitosamente con Pase ${tier}! Ya puedes canjear tus beneficios en bares de Viña.`
    });
  });

  // 10. Chat Messages
  app.get("/api/messages/:matchId", (req, res) => {
    const matchId = req.params.matchId;
    const messages = messagesStore[matchId] || [];
    res.json({
      success: true,
      matchId,
      messages
    });
  });

  app.post("/api/messages/:matchId", (req, res) => {
    const matchId = req.params.matchId;
    const { text, type, eventInviteData } = req.body;

    if (!text && !eventInviteData) {
      return res.status(400).json({ success: false, error: "Message text or event is required" });
    }

    if (!messagesStore[matchId]) {
      messagesStore[matchId] = [];
    }

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      matchId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text: text || '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: type || 'TEXT',
      eventInviteData
    };

    messagesStore[matchId].push(newMsg);

    // Update match last message
    const match = matches.find(m => m.id === matchId);
    if (match) {
      match.lastMessage = text || `Invitación a evento: ${eventInviteData?.eventTitle}`;
      match.lastMessageTime = newMsg.timestamp;
    }

    // Friendly auto-reply simulation after brief moment if it was user message
    if (match && messagesStore[matchId].length % 2 === 1) {
      setTimeout(() => {
        const replies = [
          `¡Buena onda! Me tinca caleta ese panorama en ${match.sharedFavoriteBars[0] || 'Bar 2 Poniente'}. ¿A qué hora nos encontramos?`,
          `¡Súper! Justo andaba buscando con quién ir a los eventos de ViñaSocial este finde 🙌`,
          `¡Wena! Dale, me parece perfecto. Llevo a un par de amigos también si quieres sumar más gente.`,
          `¡Me encanta ese bar! Tienen un pisco sour y unas tablas buenísimas 🍹`
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const autoMsg: ChatMessage = {
          id: `msg-reply-${Date.now()}`,
          matchId,
          senderId: match.profile.id,
          senderName: match.profile.name,
          senderAvatar: match.profile.avatar,
          text: randomReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: 'TEXT'
        };
        messagesStore[matchId].push(autoMsg);
        match.lastMessage = autoMsg.text;
        match.lastMessageTime = autoMsg.timestamp;
      }, 1200);
    }

    res.json({
      success: true,
      message: newMsg
    });
  });

  // 11. AI Icebreaker generator endpoint
  app.post("/api/ai/icebreaker", async (req, res) => {
    const { targetUserId } = req.body;
    const targetProfile = profiles.find(p => p.id === targetUserId) || matches.find(m => m.profile.id === targetUserId)?.profile;

    if (!targetProfile) {
      return res.status(404).json({ success: false, error: "Perfil no encontrado" });
    }

    try {
      const suggestion = await generateIcebreaker(currentUser, targetProfile);
      res.json({
        success: true,
        icebreaker: suggestion
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 12. AI Bar Meetup Plan generator endpoint
  app.post("/api/ai/bar-plan", async (req, res) => {
    const { targetUserId, barName } = req.body;
    const targetProfile = profiles.find(p => p.id === targetUserId) || matches.find(m => m.profile.id === targetUserId)?.profile;

    if (!targetProfile) {
      return res.status(404).json({ success: false, error: "Perfil no encontrado" });
    }

    try {
      const plan = await generateBarPlan(
        currentUser, 
        targetProfile, 
        barName || targetProfile.favoriteBars[0] || "Bar 2 Poniente"
      );
      res.json({
        success: true,
        plan
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 13. Android Developer Specs & API Integration Guide endpoint
  app.get("/api/android-docs", (req, res) => {
    res.json({
      title: "ViñaSocial Android App Integration API",
      description: "Documentación y endpoints REST listos para consumir desde Kotlin / Jetpack Compose o Java en Android.",
      baseUrl: req.protocol + '://' + req.get('host') + '/api',
      endpoints: [
        { method: "GET", path: "/api/health", desc: "Verificar conectividad del servidor" },
        { method: "GET", path: "/api/me", desc: "Obtener perfil del usuario autenticado" },
        { method: "PUT", path: "/api/me", desc: "Actualizar datos, aficiones y bares favoritos" },
        { method: "GET", path: "/api/profiles", desc: "Feed de perfiles con filtros (?sector, ?intent, ?interest)" },
        { method: "POST", path: "/api/swipe", desc: "Enviar swipe { targetUserId, action: 'LIKE'|'PASS'|'SUPER_LIKE' }" },
        { method: "GET", path: "/api/matches", desc: "Listado de amigos y matches confirmados" },
        { method: "GET", path: "/api/events", desc: "Eventos, mixers y fiestas en bares de Viña del Mar" },
        { method: "POST", path: "/api/events/:id/rsvp", desc: "Confirmar asistencia / Canje de entrada con membresía" },
        { method: "GET", path: "/api/venues", desc: "Bares asociados con promociones en Viña" },
        { method: "GET", path: "/api/memberships", desc: "Planes y beneficios de membresía Club Viña" },
        { method: "POST", path: "/api/memberships/upgrade", desc: "Actualizar pase { tier: 'CLUB_VIÑA'|'VIP_ALL_ACCESS' }" },
        { method: "GET", path: "/api/messages/:matchId", desc: "Historial de mensajes de chat" },
        { method: "POST", path: "/api/messages/:matchId", desc: "Enviar mensaje o invitación a bar" },
        { method: "POST", path: "/api/ai/icebreaker", desc: "Generar rompehielos con Inteligencia Artificial" }
      ],
      sampleKotlinRetrofitInterface: `
package com.vinasocial.app.network

import retrofit2.Response
import retrofit2.http.*

interface VinaSocialApiService {
    @GET("api/me")
    suspend fun getCurrentUser(): Response<UserProfileResponse>

    @GET("api/profiles")
    suspend fun getDiscoveryFeed(
        @Query("sector") sector: String? = null,
        @Query("intent") intent: String? = null
    ): Response<ProfilesFeedResponse>

    @POST("api/swipe")
    suspend fun sendSwipe(@Body swipeRequest: SwipeRequest): Response<SwipeResponse>

    @GET("api/events")
    suspend fun getBarEvents(): Response<EventsResponse>

    @POST("api/events/{id}/rsvp")
    suspend fun rsvpEvent(
        @Path("id") eventId: String,
        @Body rsvp: RsvpRequest
    ): Response<RsvpResponse>

    @GET("api/matches")
    suspend fun getMatches(): Response<MatchesResponse>

    @GET("api/messages/{matchId}")
    suspend fun getMessages(@Path("matchId") matchId: String): Response<ChatResponse>

    @POST("api/messages/{matchId}")
    suspend fun sendMessage(
        @Path("matchId") matchId: String,
        @Body message: SendMessageRequest
    ): Response<SendMessageResponse>
}
      `
    });
  });

  // ==========================================
  // VITE MIDDLEWARE SETUP
  // ==========================================
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ViñaSocial server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
