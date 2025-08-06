import { fetchCitySuggestions } from '../../infrastructure/apiClients/GeoClient';
import { getWeatherData } from '../../infrastructure/apiClients/WeatherClient';
import { ActivityRanker } from '../../domain/services/ActivityRanker';

export const resolvers = {
  Query: {
    suggestCities: async (_: any, { input }: { input: string }) => {
      return fetchCitySuggestions(input);
    },
    weatherForecast: async (_: any, { city }: { city: string }) => {
      const cities = await fetchCitySuggestions(city);
      if (!cities.length) throw new Error('City not found');

      const { latitude, longitude } = cities[0];
      return getWeatherData(latitude, longitude);
    },
    activityRanking: async (_: any, { latitude, longitude }: { latitude: number, longitude: number }) => {
      const weather = await getWeatherData(latitude, longitude);
      const ranker = new ActivityRanker();
      return ranker.rankActivitiesByWeather(weather);
    },
    health: () => 'ok'
  }
};