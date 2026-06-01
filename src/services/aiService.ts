import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateBeachBriefing = async (weather: any, notes: any[], userName: string) => {
  try {
    const prompt = `
      Sei "Onda", l'assistente AI avanzato per operatori balneari in Italia.
      L'utente si chiama: ${userName}.
      
      Dati attuali della spiaggia:
      - Temperatura: ${weather.temp}°C
      - Condizione: ${weather.condition}
      - Pressione: ${weather.pressure} hPa
      
      Note recenti dell'operatore:
      ${notes.slice(0, 5).map(n => `- ${n.date}: ${n.text}`).join('\n')}

      Genera un breve bollettino giornaliero (max 3-4 punti) che includa:
      1. Un consiglio operativo basato sul meteo (es. se c'è vento, consiglia di chiudere gli ombrelloni).
      2. Una piccola nota motivazionale "mediterranea".
      3. Suggerimento sulla gestione del flusso basato sulle note (se hanno avuto problemi in passato).
      
      Ritorna il risultato in formato JSON con questi tasti:
      {
        "title": "Titolo accattivante",
        "advice": "Consiglio tecnico",
        "motivation": "Frase motivazionale",
        "alerts": ["allerta 1", "allerta 2"]
      }
      Usa solo lingua italiana. Sii professionale ma solare.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Error:", error);
    return {
      title: "Onda è Offline",
      advice: "Controlla il vento localmente.",
      motivation: "Il mare è sempre uguale e sempre diverso.",
      alerts: ["Errore nel caricamento dati AI"]
    };
  }
};
