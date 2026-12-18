
# FoodSave — Technology Stack

## 1. Overview

FoodSave uses the MERN stack with TypeScript and supporting development tools.

The technology choices prioritize maintainability, security, performance, scalability, and developer productivity.

Exact package versions will be selected during environment setup and recorded in the package lockfile.

## 2. Frontend Technologies

| Technology | Purpose |
|---|---|
| React | Build reusable user interfaces |
| Vite | Frontend development server and bundler |
| TypeScript | Static typing and safer development |
| Tailwind CSS | Utility-first styling |

### React

React will be used to build the application interface through reusable components.

Responsibilities:
- Render application pages.
- Manage user interactions.
- Build reusable UI components.
- Display API data.
- Handle loading and error states.

### Vite

Vite will provide the frontend development environment and production build process.

### TypeScript

TypeScript will be used throughout the frontend and backend.

It helps identify type-related errors and makes application code easier to maintain.

### Tailwind CSS

Tailwind CSS will provide a consistent styling approach.

The design must remain responsive, accessible, and consistent with the approved design system.

## 3. Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend REST API framework |
| TypeScript | Backend static typing |

### Node.js

Node.js will run the backend application.

### Express.js

Express will handle:
- API routes.
- Middleware.
- HTTP requests and responses.
- Error handling.
- Backend application configuration.

### TypeScript

Backend code must use strong typing and maintain clear module boundaries.

## 4. Database Technologies

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |

### MongoDB Atlas

MongoDB Atlas will store FoodSave application data.

Initial collections:

- users
- providerProfiles
- organizationProfiles
- foodListings
- reservations
- notifications
- reports

### Mongoose

Mongoose will manage:
- Database schemas.
- Models.
- Data validation.
- Database queries.
- Relationships and references.

Database design and reservation consistency requirements are documented separately.

## 5. Validation

### Zod

Zod will validate incoming data and application inputs.

Validation must be performed on the backend for all critical operations.

Frontend validation may improve user experience but must never replace backend validation.

## 6. Authentication and Password Security

| Technology | Purpose |
|---|---|
| JWT | Authentication tokens |
| bcrypt | Password hashing |
| HTTP-only cookies | Secure token storage in the browser |

Authentication must follow the approved security architecture.

Important considerations:

- Secure cookie configuration.
- SameSite policy.
- HTTPS in production.
- CORS credential configuration.
- CSRF protection where applicable.
- Token expiration.
- Logout and invalidation strategy.
- Backend authorization.

Never store plaintext passwords.

## 7. Testing Technologies

| Technology | Purpose |
|---|---|
| Vitest | Unit and frontend testing |
| Supertest | Backend API testing |
| Playwright | End-to-end browser testing |

Testing must cover normal operations, invalid inputs, permissions, edge cases, and reservation integrity.

## 8. Version Control

| Technology | Purpose |
|---|---|
| Git | Version control |
| GitHub | Remote repository and collaboration |

Development changes must be tracked through meaningful commits.

Secrets and environment files must never be committed.

## 9. Deployment Technologies

| Platform | Purpose |
|---|---|
| Vercel | Frontend hosting |
| Railway | Backend hosting |
| MongoDB Atlas | Cloud database hosting |

These are the approved proposed deployment platforms.

External account setup and service connections will happen during the relevant development milestone, with user approval.

## 10. Development Standards

All technologies must be used according to these principles:

- Prefer stable and maintained dependencies.
- Avoid unnecessary packages.
- Keep dependencies updated responsibly.
- Use TypeScript consistently.
- Avoid duplicated functionality.
- Write testable code.
- Consider performance and resource consumption.
- Follow established project architecture.

## 11. Package Management

Exact package versions will be selected during project setup.

Requirements:

- Use a consistent package manager across the monorepo.
- Commit the appropriate lockfile.
- Avoid unnecessary dependency duplication.
- Review new dependencies before installation.
- Do not upgrade major versions without reviewing compatibility.

The package manager will be confirmed during Milestone 1.

## 12. Technology Change Policy

The following require user approval before changing:

- Frontend framework.
- Backend framework.
- Database technology.
- ODM.
- Authentication technology.
- Validation technology.
- Testing strategy.
- Hosting platforms.
- Major dependencies.

Any approved change must be documented with its reason and trade-offs.

## 13. Current Status

**Technology stack:** Approved baseline documented.

**Exact package versions:** To be selected during environment setup.

**Implementation:** Not started.
