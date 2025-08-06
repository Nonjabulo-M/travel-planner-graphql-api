import { Weather } from '../entities/Weather';
import { RankedActivity } from '../entities/RankedActivity';
import { ActivityType } from '../entities/ActivityType ';

export class ActivityRanker {
  rankActivitiesByWeather(weather: Weather): RankedActivity[] {
    const { temperature, precipitation, windSpeed } = weather;

    const scores: RankedActivity[] = [
      { activity: ActivityType.SKIING, score: temperature < 0 ? 9 : 1 },
      { activity: ActivityType.SURFING, score: temperature > 20 && windSpeed > 10 ? 8 : 2 },
      { activity: ActivityType.INDOOR_SIGHTSEEING, score: precipitation > 2 ? 9 : 4 },
      { activity: ActivityType.OUTDOOR_SIGHTSEEING, score: precipitation < 1 && temperature > 10 ? 8 : 3 },
    ];

    return scores.sort((a, b) => b.score - a.score);
  }
}
