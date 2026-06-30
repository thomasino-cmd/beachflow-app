import { Weather } from '../types';

export const fetchWeather = async (lat: number, lon: number): Promise<Weather> => {
  try {
    const response = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.warn('Weather fetch failed, using fallback:', error);
    // Fallback to static data if API fails
    return { temp: 24, condition: 'Soleggiato', pressure: 1012 };
  }
};
