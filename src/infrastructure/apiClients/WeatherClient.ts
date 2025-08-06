import axios from 'axios';

export async function getWeatherData(latitude: number, longitude: number) {
  const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude,
      longitude,
      current: 'temperature_2m,precipitation,wind_speed_10m',
      timezone: 'auto',
    }
  });

  const current = response.data.current;
  return {
    temperature: current.temperature_2m,
    precipitation: current.precipitation,
    windSpeed: current.wind_speed_10m,
  };
}
