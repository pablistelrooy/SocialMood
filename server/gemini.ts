import { GoogleGenAI } from "@google/genai";

// Initialize Gemini SDK with User-Agent header for telemetry
export const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

export async function generateIcebreaker(
  userA: { name: string; interests: string[]; favoriteBars: string[]; favoriteDrinks: string[] },
  userB: { name: string; interests: string[]; favoriteBars: string[]; favoriteDrinks: string[]; bio: string; icebreakerQuestion?: string }
): Promise<string> {
  if (!ai) {
    // Fallback if no API key is set
    return `¡Hola ${userB.name}! Vi que te gusta ${userB.interests[0] || 'recorrer Viña'} y ${userB.favoriteBars[0] || 'salir a tomar algo'}. ¿Qué tal una salida este fin de semana?`;
  }

  try {
    const prompt = `Actúa como el asistente de matchmaking y amistad de "ViñaSocial", una app de citas y amigos orientada a reuniones en bares de Viña del Mar, Chile.
Genera un mensaje o pregunta rompehielos (icebreaker) ingenioso, amigable, cálido, casual y natural en español chileno (tono buena onda, cercano, respetuoso, usando modismos sutiles como "wena", "panorama", "trago", "sunset", "piscola" o referencias a sectores como Reñaca, Poniente, 8 Norte).

Perfil del usuario que envía:
- Nombre: ${userA.name}
- Intereses: ${userA.interests.join(', ')}
- Bares favoritos: ${userA.favoriteBars.join(', ')}

Perfil de la persona con quien hizo match:
- Nombre: ${userB.name}
- Bio: "${userB.bio}"
- Intereses: ${userB.interests.join(', ')}
- Bares favoritos: ${userB.favoriteBars.join(', ')}
- Bebidas favoritas: ${userB.favoriteDrinks.join(', ')}
- Pregunta del perfil: ${userB.icebreakerQuestion || 'Ninguna'}

Devuelve SOLO el texto del mensaje rompehielo sugerido (1 o 2 oraciones directas para copiar y pegar en el chat).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
    });

    return response.text?.trim() || `¡Hola ${userB.name}! Noté que ambos compartimos el gusto por ${userB.interests[0]}. ¿Cuál es tu bar favorito en Viña para conversar?`;
  } catch (error) {
    console.error("Error generating icebreaker with Gemini:", error);
    return `¡Hola ${userB.name}! Coincidimos en varios gustos como ${userB.interests[0] || 'la buena música'}. ¿Nos vemos en alguno de los eventos de ViñaSocial?`;
  }
}

export async function generateBarPlan(
  userA: { name: string; interests: string[] },
  userB: { name: string; interests: string[] },
  barName: string
): Promise<{ title: string; planSteps: string[]; recommendedDrink: string; conversationTopic: string }> {
  if (!ai) {
    return {
      title: `Previa & Tragos en ${barName}`,
      planSteps: [
        `19:30 hrs - Encuentro en la terraza de ${barName}`,
        `20:15 hrs - Pedir tabla de picoteo para compartir y brindar`,
        `21:30 hrs - Continuar la charla o sumarse a un evento cercano`
      ],
      recommendedDrink: 'Aperol Spritz o Cerveza Artesanal',
      conversationTopic: `Descubrir cuál es el mejor panorama de fin de semana en Viña del Mar.`
    };
  }

  try {
    const prompt = `Eres el recomendador de salidas de ViñaSocial en Viña del Mar, Chile.
Diseña un mini plan de salida de amigos/encuentro en el bar "${barName}".
Usuario 1: ${userA.name}, Gustos: ${userA.interests.join(', ')}
Usuario 2: ${userB.name}, Gustos: ${userB.interests.join(', ')}

Responde en formato JSON con la siguiente estructura:
{
  "title": "Nombre creativo del panorama",
  "planSteps": ["Paso 1 con horario sugerido", "Paso 2", "Paso 3"],
  "recommendedDrink": "Bebida o cóctel sugerido",
  "conversationTopic": "Tema de conversación divertido y local para romper el hielo"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return {
      title: parsed.title || `Panorama en ${barName}`,
      planSteps: parsed.planSteps || [
        `20:00 - Llegada a ${barName} para agarrar buena mesa`,
        `20:45 - Tragos de bienvenida y picoteo`,
        `22:00 - Paseo o sumarse a la música`
      ],
      recommendedDrink: parsed.recommendedDrink || 'Piscola o Gin Tonic de autor',
      conversationTopic: parsed.conversationTopic || '¿Cuál es el mejor rincón escondido de la V Región?'
    };
  } catch (error) {
    console.error("Error generating bar plan:", error);
    return {
      title: `Salida a ${barName}`,
      planSteps: [
        `20:00 hrs - Encuentro en ${barName}`,
        `20:45 hrs - Picoteo y tragos para compartir`,
        `22:00 hrs - Recorrido por el sector Poniente`
      ],
      recommendedDrink: 'Cóctel de autor de la casa',
      conversationTopic: 'Aficiones y anécdotas de salidas en Viña'
    };
  }
}
