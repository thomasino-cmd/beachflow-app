export const generateBeachBriefing = async (weather: any, notes: any[], userName: string) => {
  try {
    const response = await fetch('/api/ai/briefing', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ weather, notes, userName }),
    });

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    return await response.json();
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
