import { UserProfile, BarVenue, BarEvent, MembershipPlan } from '../types';

export const CURRENT_USER: UserProfile = {
  id: 'user-me',
  name: 'Matías Silva',
  age: 26,
  profession: 'Diseñador UI/UX & Fotógrafo',
  bio: 'Amante de las tardes en la playa de Reñaca, el café de especialidad y una buena piscola o cerveza artesanal los viernes. Busco ampliar mi grupo de amigos para salir a bares en Viña y hacer planes al aire libre.',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
  photos: [
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
  ],
  gender: 'Hombre',
  locationSector: 'Sector 2 Poniente / 8 Norte',
  interests: ['Cerveza Artesanal', 'Fotografía', 'Música Indie', 'Trekking Dunas', 'Coctelería de Autor', 'Padel', 'Cafeterías Bonitas'],
  favoriteBars: ['Bar 2 Poniente', 'Journal Bar Viña', 'Valparaíso Brewing Co', 'Terraza 8 Norte'],
  socialIntent: 'AMISTAD',
  favoriteDrinks: ['Piscola 40° con Limón', 'Cerveza IPA Kross', 'Gin Tonic'],
  membershipTier: 'CLUB_VIÑA',
  verified: true,
  zodiacSign: 'Tauro ♉',
  anthemTrack: {
    title: 'San Lucas',
    artist: 'Kevin Kaarl'
  },
  icebreakerQuestion: '¿Tu bar predilecto en Viña para conversar o para bailar?',
  stats: {
    eventsAttended: 4,
    matchesCount: 12,
    reputationScore: 98
  }
};

export const INITIAL_PROFILES: UserProfile[] = [
  {
    id: 'p-valeria',
    name: 'Valeria Morales',
    age: 25,
    profession: 'Arquitecta & Sommelier aficionada',
    bio: 'Recién llegada a vivir al plan de Viña. Me encanta recorrer bares con terrazas, probar vinos chilenos y charlar de arte y música. Busco grupito para salir los jueves de after-office.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
    ],
    gender: 'Mujer',
    locationSector: 'Sector 1 Poniente',
    interests: ['Vinos Chilenos', 'Coctelería de Autor', 'Música Indie', 'Arquitectura', 'Cafeterías Bonitas', 'Cine Arte'],
    favoriteBars: ['Bar 2 Poniente', 'Terraza 8 Norte', 'La Verbena Viña', 'Café Journal'],
    socialIntent: 'AMISTAD',
    favoriteDrinks: ['Aperol Spritz', 'Vino Carménère', 'Negroni'],
    membershipTier: 'VIP_ALL_ACCESS',
    verified: true,
    zodiacSign: 'Libra ♎',
    anthemTrack: {
      title: 'Midnight City',
      artist: 'M83'
    },
    icebreakerQuestion: '¿Aperol Spritz en la puesta de sol o piscola con buena música?',
    stats: {
      eventsAttended: 6,
      matchesCount: 19,
      reputationScore: 99
    }
  },
  {
    id: 'p-ignacio',
    name: 'Ignacio Riquelme',
    age: 28,
    profession: 'Ingeniero de Software & Runner',
    bio: 'Fan de las cervezas lupuladas, los juegos de mesa y salir a correr por la costanera de San Martín. Busco compas para armar noches de trivia en bares y salir el fin de semana.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'
    ],
    gender: 'Hombre',
    locationSector: 'San Martín / 6 Norte',
    interests: ['Cerveza Artesanal', 'Board Games', 'Running Costanera', 'Trekking Dunas', 'Tecnología', 'Padel'],
    favoriteBars: ['Valparaíso Brewing Co', 'El Irlandés Viña', 'Journal Bar Viña'],
    socialIntent: 'BAR_HOPPING',
    favoriteDrinks: ['Cerveza IPA Kross', 'Stout Artesanal', 'Fernet con Coca'],
    membershipTier: 'CLUB_VIÑA',
    verified: true,
    zodiacSign: 'Aries ♈',
    anthemTrack: {
      title: 'Electric Feel',
      artist: 'MGMT'
    },
    icebreakerQuestion: '¿Cuál es la mejor hamburguesa con cerveza artesanal en Viña?',
    stats: {
      eventsAttended: 5,
      matchesCount: 14,
      reputationScore: 95
    }
  },
  {
    id: 'p-camila',
    name: 'Camila Sepúlveda',
    age: 24,
    profession: 'Community Manager & DJ aficionada',
    bio: 'Viviendo en Reñaca 🌊. Amante de la electrónica suave, los sunsets en terrazas y las risas espontáneas. Quiero conocer gente buena onda para armar previas y asistir a los eventos de ViñaSocial.',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
    ],
    gender: 'Mujer',
    locationSector: 'Reñaca Costa',
    interests: ['Música Indie', 'Coctelería de Autor', 'Surf & Playa', 'Sunset Drinks', 'Fotografía', 'Salir de Fiesta'],
    favoriteBars: ['BocaMara Reñaca', 'Sunset Bar Miramar', 'Terraza 8 Norte'],
    socialIntent: 'SALIR_DE_FIESTA',
    favoriteDrinks: ['Gin Tonic con Frutos Rojos', 'Mojito Maracuyá', 'Espumante'],
    membershipTier: 'VIP_ALL_ACCESS',
    verified: true,
    zodiacSign: 'Géminis ♊',
    anthemTrack: {
      title: 'Music Sounds Better With You',
      artist: 'Stardust'
    },
    icebreakerQuestion: '¿Sunset en Reñaca o bar íntimo en el Poniente?',
    stats: {
      eventsAttended: 8,
      matchesCount: 27,
      reputationScore: 100
    }
  },
  {
    id: 'p-esteban',
    name: 'Esteban Carvajal',
    age: 27,
    profession: 'Kinesiólogo & Guitarrista',
    bio: 'Me gusta la música en vivo, el rock clásico y las buenas charlas de sobremesa. Me uní para conocer gente sincera y armar salidas grupales a bares con bandas en vivo.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    photos: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=600&q=80'
    ],
    gender: 'Hombre',
    locationSector: 'Cerro Castillo / Caleta Abarca',
    interests: ['Música en Vivo', 'Guitarra', 'Cerveza Artesanal', 'Trekking', 'Gastronomía Marina'],
    favoriteBars: ['Journal Bar Viña', 'Bar 2 Poniente', 'Club de Jazz Valparaíso/Viña'],
    socialIntent: 'AMISTAD',
    favoriteDrinks: ['Piscola Mistral Especial', 'Cerveza Amber Ale', 'Whisky Sour'],
    membershipTier: 'CLUB_VIÑA',
    verified: true,
    zodiacSign: 'Sagitario ♐',
    anthemTrack: {
      title: 'Tren al Sur',
      artist: 'Los Prisioneros'
    },
    icebreakerQuestion: 'Si pudieras escuchar a cualquier banda en vivo en un bar chico en Viña, ¿cuál sería?',
    stats: {
      eventsAttended: 3,
      matchesCount: 11,
      reputationScore: 96
    }
  },
  {
    id: 'p-florencia',
    name: 'Florencia Bahamondes',
    age: 26,
    profession: 'Periodista & Creadora Gastronómica',
    bio: 'Exploro la gastronomía de la V Región plato por plato. Me fascinan las tapas, los bares escondidos y la gente con buena vibra. ¡Armemos un grupito para la ruta de bares este finde!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80'
    ],
    gender: 'Mujer',
    locationSector: 'Sector 5 Poniente / 3 Norte',
    interests: ['Gastronomía Marina', 'Tapas & Picoteos', 'Coctelería de Autor', 'Vinos Chilenos', 'Cafeterías Bonitas', 'Viajes'],
    favoriteBars: ['La Verbena Viña', 'Bar 2 Poniente', 'BocaMara Reñaca', 'Terraza 8 Norte'],
    socialIntent: 'EVENTUALMENTE_PAREJA',
    favoriteDrinks: ['Pisco Sour Peruano/Chileno', 'Sangría de Verano', 'Aperol Spritz'],
    membershipTier: 'VIP_ALL_ACCESS',
    verified: true,
    zodiacSign: 'Tauro ♉',
    anthemTrack: {
      title: 'Mon Amour',
      artist: 'Zzoilo & Aitana'
    },
    icebreakerQuestion: '¿El mejor lugar de Viña para comerse unas machas a la parmesana con un buen trago?',
    stats: {
      eventsAttended: 7,
      matchesCount: 22,
      reputationScore: 98
    }
  },
  {
    id: 'p-tomas',
    name: 'Tomás Edwards',
    age: 29,
    profession: 'Emprendedor Gastronómico & Sommelier de Café',
    bio: 'Siempre con ideas de proyectos y ganas de conectar con mentes creativas. Fanático del buen café por la mañana y el gin de autor al atardecer en terrazas de Viña.',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
    photos: [
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'
    ],
    gender: 'Hombre',
    locationSector: 'Sector Poniente / 1 Norte',
    interests: ['Café de Especialidad', 'Networking Creativo', 'Coctelería de Autor', 'Padel', 'Fotografía'],
    favoriteBars: ['Terraza 8 Norte', 'Bar 2 Poniente', 'Journal Bar Viña'],
    socialIntent: 'NETWORKING_CREATIVO',
    favoriteDrinks: ['Gin Tonic London Dry', 'Espresso Martini', 'Cerveza Pale Ale'],
    membershipTier: 'VIP_ALL_ACCESS',
    verified: true,
    zodiacSign: 'Capricornio ♑',
    anthemTrack: {
      title: 'Feels Like Summer',
      artist: 'Childish Gambino'
    },
    icebreakerQuestion: '¿Cuál es tu proyecto o sueño actual que te gustaría charlar con un trago en mano?',
    stats: {
      eventsAttended: 9,
      matchesCount: 31,
      reputationScore: 100
    }
  }
];

export const BAR_VENUES: BarVenue[] = [
  {
    id: 'bar-2-poniente',
    name: 'Bar 2 Poniente',
    sector: 'Sector Poniente',
    address: '2 Poniente 345, Viña del Mar',
    vibe: 'Coctelería de autor, terraza cálida, ambiente bohemio chic y música indie.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    discountWithMembership: '20% en toda la carta de cócteles + Trago de cortesía',
    specialtyDrink: 'Pisco Sour Maracuyá & Gin Fresa Silvestre',
    rating: 4.9
  },
  {
    id: 'bar-journal',
    name: 'Journal Bar & Restaurant',
    sector: 'Sector 8 Norte / San Martín',
    address: 'Agua Santa & Plan Viña del Mar',
    vibe: 'El clásico punto de encuentro juvenil de Viña con terraza amplia, pizzas y cervezas.',
    image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80',
    discountWithMembership: 'Entrada liberada a fiestas + 2x1 en Piscolas los jueves',
    specialtyDrink: 'Piscola 40° Tradicional & Tablas para compartir',
    rating: 4.7
  },
  {
    id: 'bar-bocamara',
    name: 'BocaMara Sunset Bar',
    sector: 'Reñaca Costa',
    address: 'Av. Borgoño 14500, Reñaca',
    vibe: 'Vista panorámica al océano Pacífico, DJ sets al atardecer y ambiente playero.',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    discountWithMembership: 'Acceso VIP sin fila en Sunsets + Copa de Espumante',
    specialtyDrink: 'Aperol Sunset Spritz & Ceviches frescos',
    rating: 4.8
  },
  {
    id: 'bar-valpo-brewing',
    name: 'Valparaíso Brewing Co - Taproom Viña',
    sector: 'Sector 3 Poniente',
    address: '3 Poniente 420, Viña del Mar',
    vibe: '16 salidas de cerveza tirada artesanal, mesas largas para socializar y noches de trivia.',
    image: 'https://images.unsplash.com/photo-1538488881522-4328fb77821c?auto=format&fit=crop&w=800&q=80',
    discountWithMembership: 'Pinta de bienvenida mensual + 15% en growlers y comida',
    specialtyDrink: 'IPA Porteña Doble Lúpulo & Burgers Smash',
    rating: 4.8
  }
];

export const UPCOMING_EVENTS: BarEvent[] = [
  {
    id: 'event-speed-friending',
    title: 'Speed-Friending & Cocktails en 2 Poniente',
    subtitle: 'Rondas dinámicas de 5 minutos para conocer nuevos amigos con preguntas rompehielos.',
    barName: 'Bar 2 Poniente',
    barAddress: '2 Poniente 345, Viña del Mar',
    sector: 'Sector Poniente',
    date: 'Viernes 28 de Agosto, 20:30 hrs',
    rawDate: '2026-08-28T20:30:00Z',
    category: 'SPEED_FRIENDING',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
    description: '¿Quieres ampliar tu círculo en Viña sin la incomodidad de ir solo a un bar? Este evento está diseñado para romper el hielo en un ambiente distendido con tarjetas de conversación guiadas por la app, cócteles de autor y música ambiental.',
    attendeesCount: 28,
    maxCapacity: 40,
    priceCLP: 12000,
    freeForMembers: true,
    memberPriceCLP: 0,
    tags: ['Amistad', 'Coctelería', 'Rompehielos', 'Música Indie', 'Edad 21-35'],
    attendeesPreview: [
      { id: 'p-valeria', name: 'Valeria M.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
      { id: 'p-tomas', name: 'Tomás E.', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80' },
      { id: 'p-camila', name: 'Camila S.', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80' },
      { id: 'p-ignacio', name: 'Ignacio R.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' }
    ],
    dressCode: 'Casual con estilo / Smart Casual',
    perks: ['Trago de bienvenida incluido (Gin Tonic o Pisco Sour)', 'Juegos de interacción grupales', 'Match instantáneo post-evento'],
    hostName: 'Equipo ViñaSocial Staff',
    userRsvpStatus: 'GOING'
  },
  {
    id: 'event-sunset-reñaca',
    title: 'Sunset Mixer & Deep House en Terraza Reñaca',
    subtitle: 'Brindis al atardecer frente al mar, DJ en vivo y grupos para charlar y disfrutar.',
    barName: 'BocaMara Sunset Bar',
    barAddress: 'Av. Borgoño 14500, Reñaca',
    sector: 'Reñaca Costa',
    date: 'Sábado 29 de Agosto, 18:30 hrs',
    rawDate: '2026-08-29T18:30:00Z',
    category: 'SUNSET_PARTY',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    description: 'El clásico sunset de Reñaca en su versión más social. Ideal si te gusta la música electrónica chill, contemplar el sol cayendo en el horizonte y compartir picoteos marinos con gente con ganas de pasarlo bien.',
    attendeesCount: 45,
    maxCapacity: 60,
    priceCLP: 15000,
    freeForMembers: true,
    memberPriceCLP: 0,
    tags: ['Sunset', 'Deep House', 'Vista al Mar', 'Playa & Cócteles'],
    attendeesPreview: [
      { id: 'p-camila', name: 'Camila S.', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80' },
      { id: 'p-florencia', name: 'Florencia B.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80' },
      { id: 'p-esteban', name: 'Esteban C.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80' }
    ],
    dressCode: 'Sunset Chic / Ropa cómoda y abrigadora para la brisa',
    perks: ['Copa de Aperol o Espumante', 'Terraza reservada exclusiva para miembros', 'Descuento en tablas de ceviche'],
    hostName: 'Camila (Embajadora ViñaSocial)',
    userRsvpStatus: 'INTERESTED'
  },
  {
    id: 'event-pubcrawl-poniente',
    title: 'Ruta de Bares & Pub Crawl Sector Poniente',
    subtitle: 'Recorrido por 3 bares icónicos de 1 a 4 Poniente con chupitos de bienvenida y dinámicas.',
    barName: 'Punto de Encuentro: Valparaíso Brewing Co',
    barAddress: '3 Poniente 420 -> Sector 2 Poniente',
    sector: 'Sector Poniente',
    date: 'Jueves 3 de Septiembre, 21:00 hrs',
    rawDate: '2026-09-03T21:00:00Z',
    category: 'PUB_CRAWL',
    image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=800&q=80',
    description: 'Una noche para no parar de reír y conocer gente en movimiento. Visitaremos 3 bares asociados con shots de bienvenida en cada parada, mesas reservadas y dinámicas grupales para que nadie se quede solo.',
    attendeesCount: 32,
    maxCapacity: 50,
    priceCLP: 14000,
    freeForMembers: false,
    memberPriceCLP: 5000,
    tags: ['Pub Crawl', 'Cervezas', 'Jueves Universitarios & Profesionales', 'Fiesta'],
    attendeesPreview: [
      { id: 'p-ignacio', name: 'Ignacio R.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
      { id: 'p-valeria', name: 'Valeria M.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' }
    ],
    dressCode: 'Casual noche',
    perks: ['3 shots de bienvenida (1 por bar)', 'Pulsera VIP sin pago de covers', 'Guía de grupo ViñaSocial'],
    hostName: 'Staff ViñaSocial',
    userRsvpStatus: 'NOT_GOING'
  },
  {
    id: 'event-trivia-beer',
    title: 'Noche de Trivia Social & Cerveza Artesanal',
    subtitle: 'Armamos equipos aleatorios para competir en cultura pop, cine, música y datos freak.',
    barName: 'Valparaíso Brewing Co - Taproom Viña',
    barAddress: '3 Poniente 420, Viña del Mar',
    sector: 'Sector 3 Poniente',
    date: 'Martes 8 de Septiembre, 20:00 hrs',
    rawDate: '2026-09-08T20:00:00Z',
    category: 'NOCHE_TRIVIA',
    image: 'https://images.unsplash.com/photo-1538488881522-4328fb77821c?auto=format&fit=crop&w=800&q=80',
    description: 'La forma más natural de hacer amigos: compitiendo en equipo con una buena cerveza artesanal. Al llegar te asignamos a una mesa con aficiones afines para responder preguntas divertidas. ¡El equipo ganador se lleva una ronda gratis!',
    attendeesCount: 22,
    maxCapacity: 35,
    priceCLP: 8000,
    freeForMembers: true,
    memberPriceCLP: 0,
    tags: ['Trivia', 'Juegos de Mesa', 'Cerveza', 'Buena Onda'],
    attendeesPreview: [
      { id: 'p-ignacio', name: 'Ignacio R.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
      { id: 'p-tomas', name: 'Tomás E.', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80' }
    ],
    dressCode: 'Informal y cómodo',
    perks: ['Pinta de cerveza tirada artesanal', 'Premios y rondas para los equipos', 'Descuento en comida para compartir'],
    hostName: 'Ignacio R. (Anfitrión de Trivia)',
    userRsvpStatus: 'NOT_GOING'
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'FREE',
    name: 'Pase Explorador (Gratis)',
    priceCLP: 0,
    period: 'Para siempre',
    description: 'Crea tu perfil, haz match con amigos de Viña y asiste a eventos pagando tu entrada individual.',
    features: [
      'Perfil con fotos, aficiones y bares favoritos',
      'Deslizar y hacer match con nuevos amigos en Viña',
      'Chat directo ilimitado con tus matches',
      'Compra de entradas a eventos a precio estándar'
    ],
    barPerks: [
      'Acceso a la cartelera pública de bares'
    ],
    colorTheme: 'slate'
  },
  {
    id: 'CLUB_VIÑA',
    name: 'Club Viña (Recomendado)',
    priceCLP: 12990,
    period: 'al mes',
    badge: 'MÁS POPULAR',
    popular: true,
    description: 'La membresía ideal para quienes quieren salir a bares, tener tragos de cortesía y asistir gratis a los mixers sociales.',
    features: [
      'Todo lo del Pase Explorador',
      'Entrada GRATIS a 2 Mixers o Speed-Friendings al mes',
      'Distintivo Club Viña verificado en tu perfil',
      'Trago de bienvenida de cortesía cada mes en bares asociados',
      '20% de descuento en cócteles en bares del Poniente y Reñaca',
      'Sugerencias inteligentes de salidas con Inteligencia Artificial'
    ],
    barPerks: [
      '1 Trago gratis al mes en Bar 2 Poniente o Journal',
      '20% de descuento permanente en bares asociados',
      'Reserva de mesas prioritarias en fines de semana'
    ],
    colorTheme: 'amber'
  },
  {
    id: 'VIP_ALL_ACCESS',
    name: 'Pase VIP All-Access',
    priceCLP: 24990,
    period: 'al mes',
    badge: 'EXPERIENCIA COMPLETA',
    description: 'Acceso total sin límites a todas las fiestas, pub crawls, terrazas VIP de Reñaca y eventos privados.',
    features: [
      'Acceso ILIMITADO y GRATIS a todos los eventos y fiestas',
      'Ingreso VIP sin fila en terrazas de Reñaca y bares',
      'Trago de cortesía en cada evento oficial al que asistas',
      'Acceso a chats grupales de previas y fiestas privadas',
      'Insignia dorada VIP en tu perfil de Tinder de amigos',
      'Posibilidad de proponer y organizar tus propios eventos'
    ],
    barPerks: [
      'Trago de cortesía en cada evento oficial',
      'Acceso a zonas VIP en BocaMara y Journal',
      'Descuentos exclusivos de hasta 30% en comida y coctelería'
    ],
    colorTheme: 'rose'
  }
];

export const INITIAL_MATCHES = [
  {
    id: 'match-1',
    userId: 'user-me',
    profile: INITIAL_PROFILES[0], // Valeria Morales
    matchedAt: 'Hace 2 horas',
    lastMessage: '¡Hola Matías! Vi que te gusta Bar 2 Poniente y la fotografía, ¿vas al Speed-Friending del viernes?',
    lastMessageTime: '18:45',
    unreadCount: 1,
    commonInterests: ['Coctelería de Autor', 'Música Indie', 'Cafeterías Bonitas'],
    sharedFavoriteBars: ['Bar 2 Poniente', 'Terraza 8 Norte', 'Café Journal'],
    aiIcebreakerPrompt: 'Ambos aman el Bar 2 Poniente y la música indie. Podrías preguntarle qué trago de autor recomienda pedir ahí.'
  },
  {
    id: 'match-2',
    userId: 'user-me',
    profile: INITIAL_PROFILES[1], // Ignacio Riquelme
    matchedAt: 'Ayer',
    lastMessage: '¡Wena! ¿Te animas a la noche de trivia en Valpo Brewing? Faltan 2 personas para el equipo.',
    lastMessageTime: 'Ayer',
    unreadCount: 0,
    commonInterests: ['Cerveza Artesanal', 'Trekking Dunas', 'Padel'],
    sharedFavoriteBars: ['Valparaíso Brewing Co', 'Journal Bar Viña'],
    aiIcebreakerPrompt: 'Comparten pasión por las cervezas lupuladas y el trekking. ¿Qué tal planear una subida a las Dunas de Concón con una cerveza después?'
  },
  {
    id: 'match-3',
    userId: 'user-me',
    profile: INITIAL_PROFILES[2], // Camila Sepúlveda
    matchedAt: 'Hace 3 días',
    lastMessage: 'Siii, el sunset en Reñaca se viene tremendo este sábado con el DJ set 🌅',
    lastMessageTime: 'Lun',
    unreadCount: 0,
    commonInterests: ['Música Indie', 'Coctelería de Autor', 'Fotografía'],
    sharedFavoriteBars: ['Terraza 8 Norte'],
    aiIcebreakerPrompt: 'Ambos disfrutan de la fotografía y los atardeceres. ¡Un buen tema de conversación es el mejor spot para ver la puesta de sol en la V Región!'
  }
];
