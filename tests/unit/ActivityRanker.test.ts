import { ActivityRanker } from '../../src/domain/services/ActivityRanker';
import { ActivityType } from '../../src/domain/entities/ActivityType ';

describe('ActivityRanker', () => {
  let ranker: ActivityRanker;

  beforeEach(() => {
    ranker = new ActivityRanker();
  });

  test('ranks SKIING highest in cold and snowy weather', () => {
    const weather = {
      temperature: -5,
      precipitation: 0.7,
      windSpeed: 5,
    };

    const rankings = ranker.rankActivitiesByWeather(weather);

    const skiingScore = rankings.find(r => r.activity === ActivityType.SKIING)?.score;
    expect(skiingScore).toBeGreaterThan(8);  // assuming max score ~9
  });

  test('ranks SURFING highest in warm and windy weather', () => {
    const weather = {
      temperature: 25,
      precipitation: 0,
      windSpeed: 15,
    };

    const rankings = ranker.rankActivitiesByWeather(weather);

    const surfingScore = rankings.find(r => r.activity === ActivityType.SURFING)?.score;
    expect(surfingScore).toBeGreaterThan(7);
  });

  test('ranks INDOOR_SIGHTSEEING highest when precipitation is high', () => {
    const weather = {
      temperature: 18,
      precipitation: 3,
      windSpeed: 2,
    };

    const rankings = ranker.rankActivitiesByWeather(weather);

    const indoorScore = rankings.find(r => r.activity === ActivityType.INDOOR_SIGHTSEEING)?.score;
    expect(indoorScore).toBeGreaterThan(8);
  });

  test('ranks OUTDOOR_SIGHTSEEING highest in dry and warm weather', () => {
    const weather = {
      temperature: 22,
      precipitation: 0,
      windSpeed: 5,
    };

    const rankings = ranker.rankActivitiesByWeather(weather);

    const outdoorScore = rankings.find(r => r.activity === ActivityType.OUTDOOR_SIGHTSEEING)?.score;
    expect(outdoorScore).toBeGreaterThan(7);
  });
});
