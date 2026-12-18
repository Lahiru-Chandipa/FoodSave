
# FoodSave — System Architecture

## 1. Architecture Overview

FoodSave follows a modular monolithic architecture using the MERN stack with TypeScript.

The application consists of:

- React frontend.
- Node.js and Express backend.
- MongoDB database.
- REST API communication.

The frontend and backend are separate applications within one monorepository.

We will not introduce microservices for the initial release.

## 2. High-Level Architecture

```text
                  USERS
                    |
                    v
          REACT + VITE FRONTEND
              TypeScript
                    |
                    | HTTPS / REST API / JSON
                    v
          NODE.JS + EXPRESS API
              TypeScript
                    |
          ---------------------
          |         |         |
          v         v         v
       Routes   Middleware  Controllers
                              |
                              v
                           Services
                              |
                              v
                           Mongoose
                              |
                              v
                         MONGODB ATLAS
```

## 3. Technology Responsibilities

| Technology | Responsibility |
|---|---|
| React | User interface |
| Vite | Frontend development and bundling |
| TypeScript | Static type checking |
| Tailwind CSS | Styling |
| Node.js | Backend JavaScript runtime |
| Express | REST API framework |
| MongoDB Atlas | Database |
| Mongoose | Database object modeling |
| Zod | Data validation |
| JWT | Authentication tokens |
| bcrypt | Password hashing |

## 4. Frontend Architecture

The frontend follows a feature-based structure.

```text
client/
└── src/
    ├── app/
    │   ├── router/
    │   ├── providers/
    │   └── config/
    │
    ├── components/
    │   ├── ui/
    │   ├── layout/
    │   └── shared/
    │
    ├── features/
    │   ├── auth/
    │   ├── listings/
    │   ├── reservations/
    │   ├── providers/
    │   ├── organizations/
    │   ├── notifications/
    │   └── admin/
    │
    ├── hooks/
    ├── lib/
    ├── services/
    ├── types/
    ├── assets/
    └── main.tsx
```

### Frontend Responsibilities

- Render user interfaces.
- Handle user interactions.
- Manage forms.
- Display API responses.
- Manage loading and error states.
- Handle client-side navigation.
- Communicate with the backend.
- Provide user-friendly route protection.

Frontend route protection is not a security boundary. Backend authorization is mandatory.

## 5. Backend Architecture

The backend follows a modular structure.

```text
server/
└── src/
    ├── config/
    │
    ├── modules/
    │   ├── auth/
    │   ├── users/
    │   ├── providers/
    │   ├── organizations/
    │   ├── listings/
    │   ├── reservations/
    │   ├── notifications/
    │   └── admin/
    │
    ├── middleware/
    ├── common/
    ├── database/
    ├── utils/
    ├── app.ts
    └── server.ts
```

### Backend Responsibilities

- Expose REST API endpoints.
- Authenticate users.
- Authorize operations.
- Validate incoming data.
- Execute business logic.
- Communicate with MongoDB.
- Handle application errors.
- Protect sensitive operations.

## 6. Backend Module Design

A typical module may contain:

```text
listings/
├── listing.model.ts
├── listing.routes.ts
├── listing.controller.ts
├── listing.service.ts
├── listing.validation.ts
└── listing.types.ts
```

Each component has a specific responsibility.

### Routes

Define API endpoints and connect middleware and controllers.

### Middleware

Handle authentication, authorization, validation, and other shared request processing.

### Controllers

Handle HTTP requests and responses.

### Services

Contain business logic and coordinate operations.

### Models

Define database schemas and data access behavior.

### Validation

Define schemas for validating incoming data.

### Types

Define reusable TypeScript types where necessary.

Only create files when their responsibilities are required. Avoid unnecessary abstractions.

## 7. Request Lifecycle

A typical API request follows this process:

1. User interacts with the React interface.
2. Frontend sends an HTTP request.
3. Express receives the request.
4. Middleware processes authentication and authorization.
5. Validation checks incoming data.
6. Controller handles the request.
7. Service executes business logic.
8. Mongoose communicates with MongoDB.
9. Backend returns an HTTP response.
10. Frontend updates the interface.

## 8. API Architecture

The backend API will use:

```text
/api/v1
```

The API will follow REST conventions and use JSON request and response bodies.

API modules will include:

- Authentication.
- Users.
- Providers.
- Organizations.
- Food listings.
- Reservations.
- Notifications.
- Administration.

Detailed endpoint definitions will be maintained separately in the API specification.

## 9. Database Architecture

MongoDB Atlas will be the primary database.

Mongoose will manage schemas, models, and database interactions.

Initial collections:

- users
- providerProfiles
- organizationProfiles
- foodListings
- reservations
- notifications
- reports

Database relationships, indexes, validation, and reservation consistency rules will be documented in the database design document.

## 10. Reservation Integrity

Reservation operations require special care.

The backend must prevent overbooking, including when multiple requests arrive concurrently.

Database operations must preserve quantity integrity.

Where multiple related database changes must succeed together, evaluate MongoDB transactions and deployment requirements.

Never rely exclusively on frontend quantity checks.

## 11. Authentication Architecture

Authentication will use JWT with secure HTTP-only cookies.

Password hashing will use bcrypt.

The implementation must carefully handle:

- Cookie security.
- SameSite settings.
- Secure cookies in production.
- CORS credentials.
- CSRF protection where applicable.
- Token expiry.
- Logout and token invalidation.
- Backend authorization.

Detailed security decisions will be maintained in the authentication and security documentation.

## 12. Error Handling

The backend must provide centralized error handling.

Requirements:

- Consistent error response structure.
- Appropriate HTTP status codes.
- Safe error messages.
- No sensitive information in responses.
- Useful server-side logging.
- Proper handling of validation and database errors.

## 13. Deployment Architecture

The proposed deployment architecture is:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Railway |
| Database | MongoDB Atlas |
| Source Code | GitHub |

External service setup will happen during the relevant development milestone.

No external service should be connected without informing and obtaining approval from the user.

## 14. Architecture Principles

- Modular monolithic architecture.
- Clear separation of responsibilities.
- Feature-based frontend organization.
- Modular backend organization.
- Strong TypeScript typing.
- Backend-enforced business rules.
- Secure API communication.
- Maintainable database access.
- Testable business logic.
- No unnecessary dependencies or abstractions.

## 15. Architecture Change Policy

Changes to the following require user approval:

- Overall architecture.
- Database technology or relationships.
- Authentication architecture.
- API conventions.
- Hosting architecture.
- Major dependencies.
- External integrations.

Any approved change must be documented.

## 16. Current Status

**Milestone:** 0 — Documentation Foundation

**Architecture:** Defined and documented.

**Application implementation:** Not started.
