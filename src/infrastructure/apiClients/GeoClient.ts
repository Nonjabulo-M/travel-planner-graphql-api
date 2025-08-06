import axios from 'axios';

const GEOCODE_BASE = 'https://geocoding-api.open-meteo.com/v1/search';

export async function fetchCitySuggestions(input: string) {
  if (input.length < 3) return [];
  const resp = await axios.get(GEOCODE_BASE, {
    params: {
      name: input,
      count: 10,
      language: 'en',
    },
  });
  const results = resp.data.results || [];
  return results.map((loc: any) => ({
    id: loc.id,
    name: loc.name,
    country: loc.country,
    latitude: loc.latitude,
    longitude: loc.longitude,
  }));
}
