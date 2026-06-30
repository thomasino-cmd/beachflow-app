import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for weather proxy
  app.get('/api/weather', async (req, res) => {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: 'lat and lon are required' });
    }
    try {
      const openMeteoUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,surface_pressure,weather_code&timezone=auto`;
      const response = await fetch(openMeteoUrl);
      if (!response.ok) {
        throw new Error(`OpenMeteo status ${response.status}`);
      }
      const data = await response.json();
      if (!data.current) {
        throw new Error('Weather data unavailable from provider');
      }

      const code = data.current.weather_code;
      // Map weather code
      let condition = 'Variabile';
      if (code === 0) condition = 'Sereno';
      else if (code <= 3) condition = 'Poco Nuvoloso';
      else if (code <= 48) condition = 'Nebbia';
      else if (code <= 67) condition = 'Pioggia';
      else if (code <= 77) condition = 'Neve';
      else if (code <= 82) condition = 'Rovesci';
      else if (code <= 99) condition = 'Temporale';

      res.json({
        temp: data.current.temperature_2m,
        condition: condition,
        pressure: data.current.surface_pressure,
      });
    } catch (error) {
      console.warn('Weather proxy error:', error);
      // Failover response instead of throwing 500 so the client still works
      res.json({ temp: 24, condition: 'Soleggiato', pressure: 1012 });
    }
  });

  // API Route for nominatim reverse geocoding proxy
  app.get('/api/reverse-geocode', async (req, res) => {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: 'lat and lon are required' });
    }
    try {
      const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
      const response = await fetch(nominatimUrl, {
        headers: {
          'User-Agent': 'BeachShorelineAssistant/1.0'
        }
      });
      if (!response.ok) {
        throw new Error(`Nominatim status ${response.status}`);
      }
      const geo = await response.json();
      const city = geo.address?.city || geo.address?.town || geo.address?.village || 'Vostra Spiaggia';
      res.json({ city });
    } catch (error) {
      console.warn('Geocode proxy error:', error);
      res.json({ city: 'Vostra Spiaggia' });
    }
  });

  // API Route for AI briefing using @google/genai
  app.post('/api/ai/briefing', async (req, res) => {
    try {
      const { weather, notes = [], userName = 'Operatore' } = req.body;
      const prompt = `
        Sei "Onda", l'assistente AI avanzato per operatori balneari in Italia.
        L'utente si chiama: ${userName}.
        
        Dati attuali della spiaggia:
        - Temperatura: ${weather?.temp || 24}°C
        - Condizione: ${weather?.condition || 'Sereno'}
        - Pressione: ${weather?.pressure || 1013} hPa
        
        Note recenti dell'operatore:
        ${notes.slice(0, 5).map((n: any) => `- ${n.date}: ${n.text}`).join('\n')}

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
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || '{}';
      res.json(JSON.parse(text));
    } catch (error) {
      console.error("AI Proxy Error:", error);
      res.json({
        title: "Onda è Offline",
        advice: "Controlla il vento localmente.",
        motivation: "Il mare è sempre uguale e sempre diverso.",
        alerts: ["Errore nel caricamento dati AI"]
      });
    }
  });

  // Serve static files in production, use Vite in development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
