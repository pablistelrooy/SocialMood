export type SocialIntent = 
  | 'AMISTAD' 
  | 'SALIR_DE_FIESTA' 
  | 'BAR_HOPPING' 
  | 'NETWORKING_CREATIVO' 
  | 'EVENTUALMENTE_PAREJA' 
  | 'PLANES_TRANQUIS';

export type MembershipTier = 'FREE' | 'CLUB_VIÑA' | 'VIP_ALL_ACCESS';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  profession: string;
  bio: string;
  avatar: string;
  photos: string[];
  gender: 'Hombre' | 'Mujer' | 'No binario' | 'Prefiero no decir';
  locationSector: string; // e.g. "Sector Poniente", "Reñaca", "Miraflores", "8 Norte / San Martín"
  interests: string[];
  favoriteBars: string[];
  socialIntent: SocialIntent;
  favoriteDrinks: string[];
  membershipTier: MembershipTier;
  verified: boolean;
  zodiacSign?: string;
  anthemTrack?: {
    title: string;
    artist: string;
  };
  icebreakerQuestion?: string;
  stats: {
    eventsAttended: number;
    matchesCount: number;
    reputationScore: number;
  };
}

export interface BarVenue {
  id: string;
  name: string;
  sector: string;
  address: string;
  vibe: string;
  image: string;
  discountWithMembership: string;
  specialtyDrink: string;
  rating: number;
}

export interface BarEvent {
  id: string;
  title: string;
  subtitle: string;
  barName: string;
  barAddress: string;
  sector: string;
  date: string; // Formato legible e.g. "Viernes 28 de Agosto, 20:30 hrs"
  rawDate: string; // ISO date
  category: 'MIXER_SOCIAL' | 'PUB_CRAWL' | 'SPEED_FRIENDING' | 'NOCHE_TRIVIA' | 'SUNSET_PARTY';
  image: string;
  description: string;
  attendeesCount: number;
  maxCapacity: number;
  priceCLP: number;
  freeForMembers: boolean;
  memberPriceCLP: number;
  tags: string[];
  attendeesPreview: Array<{
    id: string;
    name: string;
    avatar: string;
  }>;
  dressCode: string;
  perks: string[];
  hostName: string;
  userRsvpStatus?: 'GOING' | 'INTERESTED' | 'NOT_GOING';
}

export interface MatchRecord {
  id: string;
  userId: string;
  profile: UserProfile;
  matchedAt: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount?: number;
  commonInterests: string[];
  sharedFavoriteBars: string[];
  aiIcebreakerPrompt?: string;
}

export interface ChatMessage {
  id: string;
  matchId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  type?: 'TEXT' | 'ICEBREAKER' | 'EVENT_INVITE' | 'BAR_SUGGESTION';
  eventInviteData?: {
    eventId: string;
    eventTitle: string;
    barName: string;
    date: string;
  };
}

export interface MembershipPlan {
  id: MembershipTier;
  name: string;
  priceCLP: number;
  period: string;
  badge?: string;
  popular?: boolean;
  description: string;
  features: string[];
  barPerks: string[];
  colorTheme: string;
}
