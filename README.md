
# FoodSave

### Connecting surplus food with people who need it.

FoodSave is a responsive web-based food redistribution platform that connects restaurants, bakeries, cafes and other food businesses with individuals, charities and community organizations.

The platform allows food providers to publish surplus food and enables recipients to discover, reserve and collect it instead of letting it go to waste.

## Project Goals

- Reduce avoidable food waste.
- Connect surplus food providers with recipients.
- Make food discovery and reservations simple.
- Support charitable food redistribution.
- Provide a reliable and traceable collection process.

## User Categories

1. Food Providers
2. Organizations
3. Individual Recipients and Volunteers
4. Administrators

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Validation | Zod |
| Authentication | JWT, HTTP-only cookies |
| Password Hashing | bcrypt |
| Testing | Vitest, Supertest, Playwright |
| Frontend Hosting | Vercel |
| Backend Hosting | Railway |

## Architecture

FoodSave follows a modular monolithic architecture.

The repository uses a monorepo structure:

```text
FoodSave/
├── client/
├── server/
├── docs/
├── AGENTS.md
├── README.md
└── package.json
```

## Main Features

- Authentication and authorization
- User and provider profiles
- Organization management
- Surplus food listings
- Food discovery and filtering
- Food reservations
- Notifications
- Administration and moderation
- Food redistribution analytics

## Pricing Model

FoodSave supports free and discounted surplus food.

Providers can donate food or offer it at a reduced price.

## Initial Scope Exclusions

The first release will not include:

- Online payment processing
- Delivery driver management
- Complex logistics optimization
- AI food recognition
- Mobile applications
- Microservices
- Real-time chat

## Development Approach

FoodSave follows a documentation-first development workflow.

Every feature will follow these stages:

1. Understand
2. Plan
3. Implement
4. Explain
5. Test
6. Correct
7. Review
8. Commit
9. Document

Significant architectural changes require approval before implementation.

## Project Documentation

Project specifications, architecture, database design, API specifications, security requirements, development standards and roadmap are maintained in the `docs/` directory.

Start with:

- `AGENTS.md`
- `docs/00_PROJECT_OVERVIEW.md`
- `docs/02_SYSTEM_ARCHITECTURE.md`
- `docs/14_ROADMAP.md`

## Project Status

**Current milestone:** Milestone 0 — Documentation Foundation

Application development has not started yet.

## License

To be determined.
