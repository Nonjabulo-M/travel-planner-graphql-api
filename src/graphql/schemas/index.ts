import { gql } from 'apollo-server';

export const typeDefs = gql`
  enum Activity {
    SKIING
    SURFING
    INDOOR_SIGHTSEEING
    OUTDOOR_SIGHTSEEING
  }

  type City {
    id: ID!
    name: String!
    country: String!
    latitude: Float!
    longitude: Float!
  }

  type Weather {
    temperature: Float
    precipitation: Float
    windSpeed: Float
  }

  type ActivityRanking {
    activity: Activity!
    score: Int!
  }

  type Query {
    suggestCities(input: String!): [City!]!
    weatherForecast(city: String!): Weather!
    activityRanking(latitude: Float!, longitude: Float!): [ActivityRanking!]!
    health: String!
  }
`;
