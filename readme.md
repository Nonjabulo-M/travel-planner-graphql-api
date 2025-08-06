# Travel Planner GraphQL API

## Overview

This project is a Node.js backend that provides a GraphQL API for a travel planning application. It supports the following key features:

- **City Suggestions** based on partial user input (via OpenMeteo-compatible geocoding)
- **Weather Forecast** for a selected city
- **Activity Ranking** based on current weather conditions

The backend is built with the following in mind:

- **Clean architecture** principles for separation of concerns
- **Entity-based domain modeling**
- **Testability** and maintainability using unit tests
- **Minimal external dependencies**, using only `apollo-server`, `jest`, and standard libraries

---

## Tech Stack

- **Node.js**
- **Apollo Server (GraphQL)**
- **TypeScript**
- **Jest** for unit testing
- **OpenMeteo API** for geolocation and weather data

---

## Project Structure

```
/src
├── domain
│   ├── entities          # Core business entities (City, Weather, etc.)
│   └── services          # ActivityRanker logic
├── infrastructure
│   └── apiClients        # API clients for OpenMeteo services
├── graphql
│   ├── resolvers         # GraphQL resolvers using services/entities
│   └── schemas           # GraphQL schema definitions
/test
└── unit                  # Unit tests for resolvers and services
```

---

## Key Design Choices

### ✅ Clean Architecture

- **Domain Layer**: Entities (`City`, `Weather`) are decoupled from external APIs.
- **Infrastructure Layer**: Responsible for calling OpenMeteo APIs.
- **GraphQL Layer**: Maps inputs/outputs to/from the domain layer.

### ✅ GraphQL Schema

- Clear and descriptive schema fields
- Designed for extensibility

### ✅ Testing

- Unit tests cover GraphQL resolvers and domain services
- Focused on ensuring business logic behaves correctly

---

## Omissions & Trade-offs

- **No persistent storage**: City and weather data are fetched on-demand from OpenMeteo. With more time, caching or database support could be added.
- **No authentication/authorization**: Since the app is public-facing and read-only, this was omitted.
- **No CI/CD pipeline**: In a production setting, CI pipelines and environment configurations would be implemented.
- **No Input validation / middleware:** Basic request validation and middleware (e.g., for logging or error handling) are not included to keep the demo lightweight.
- **No Environment configuration:**  API keys or secrets were not needed for OpenMeteo, so .env or config-based separation was unnecessary. For secure or sensitive integrations, proper config management would be essential.

---

## How I Used AI (ChatGPT)

- Generated boilerplate code, including tests and a README for the GitHub repository.
- Assisted with debugging and resolving implementation challenges.

**Judgment applied**:  I manually reviewed, validated, and refactored all AI-generated code to ensure alignment with the project requirements and clean architecture principles. AI suggestions were used selectively, with critical thinking applied to maintain code clarity, maintainability, and domain accuracy.

---

## Future Improvements

- Add caching for repeated weather lookups
- Add database support for user-generated itineraries or favorites
- Add CI/CD pipeline and Docker containerization
- Improve testing by including integration tests (e.g., mocking HTTP requests)
- Support for more activities and seasonal logic
- Add AI suggestions based on trends

---

## Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm run test
```

---

## Author

Nonjabulo Mazibuko

---

Thank you for reviewing the submission!

