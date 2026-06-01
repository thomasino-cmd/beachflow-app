import { Weather } from '../types';

export const fetchWeather = async (lat: number, lon: number): Promise<Weather> => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,surface_pressure,weather_code&timezone=auto`
    );
    const data = await response.json();
    
    if (!data.current) throw new Error('Weather data unavailable');

    const code = data.current.weather_code;
    const condition = getWeatherCondition(code);

    return {
      temp: data.current.temperature_2m,
      condition: condition,
      pressure: data.current.surface_pressure,
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    // Fallback to static data if API fails
    return { temp: 24, condition: 'Soleggiato', pressure: 1012 };
  }
};

const getWeatherCondition = (code: number): string => {
  if (code === 0) return 'Sereno';
  if (code <= 3) return 'Poco Nuvoloso';
  if (code <= 48) return 'Nebbia';
  if (code <= 67) return 'Pioggia';
  if (code <= 77) return 'Neve';
  if (code <= 82) return 'Rovesci';
  if (code <= 99) return 'Temporale';
  return 'Variabile';
};
