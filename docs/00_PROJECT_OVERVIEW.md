
# FoodSave — Project Overview

## 1. Project Introduction

FoodSave is a web-based food redistribution platform designed to reduce avoidable food waste.

The platform connects food providers such as restaurants, bakeries, cafes, and hotels with individuals, charities, NGOs, and community organizations.

Food providers can publish surplus food that recipients can discover, reserve, and collect.

FoodSave focuses on making surplus food redistribution accessible, organized, and reliable.

## 2. Problem Statement

Food businesses frequently have surplus food that remains unsold or unused.

At the same time, individuals and community organizations may need affordable or free food.

There is no simple, centralized process for connecting these providers with potential recipients.

FoodSave aims to address this problem through a digital platform that supports food discovery, reservations, and collection.

## 3. Project Objectives

- Reduce avoidable food waste.
- Connect surplus food providers with recipients.
- Support charitable food redistribution.
- Make food discovery simple and accessible.
- Enable reliable food reservations and collection.
- Provide transparent listing and reservation statuses.
- Encourage responsible food handling.

## 4. Target Users

### 4.1 Food Providers

Businesses that publish surplus food.

Examples:
- Restaurants
- Bakeries
- Cafes
- Hotels
- Other eligible food businesses

### 4.2 Organizations

Organizations that collect or redistribute surplus food.

Examples:
- Charities
- NGOs
- Community organizations
- Food banks

### 4.3 Individual Recipients and Volunteers

Individuals who discover and reserve available surplus food or assist with collection and redistribution.

### 4.4 Administrators

Platform administrators responsible for:
- User management.
- Provider and organization oversight.
- Listing moderation.
- Reports and complaints.
- Platform monitoring.
- Analytics.

## 5. Core Platform Modules

1. Authentication and Authorization
2. User Management
3. Provider Management
4. Organization Management
5. Food Listings
6. Food Discovery and Search
7. Reservations
8. Notifications
9. Administration
10. Analytics and Reporting

## 6. Food Listing Requirements

A food listing should support:

- Food name.
- Description.
- Food category.
- Food images.
- Available quantity.
- Quantity unit.
- Preparation or production information.
- Collection window and deadline.
- Pickup address.
- Storage instructions.
- Allergen information.
- Free or discounted pricing.
- Listing availability status.

## 7. Reservation Workflow

The reservation process must follow controlled state transitions.

Initial workflow:

Available → Pending → Accepted / Rejected → Confirmed → Collected → Completed / Cancelled / Expired

The backend must enforce valid transitions.

Important business rules:

- Prevent reservations from exceeding available quantities.
- Validate reservation quantities on the backend.
- Restore quantities correctly after rejection, cancellation, or expiry.
- Prevent unauthorized users from modifying reservations.
- Prevent invalid state transitions.
- Preserve accurate reservation records.

## 8. Pricing Model

FoodSave supports two listing options:

### Free

Providers donate surplus food without charging recipients.

### Discounted

Providers offer surplus food at a reduced price.

Online payment processing is excluded from the initial release.

## 9. Initial Release Scope

The first release focuses on the essential food redistribution workflow.

Included:
- User authentication.
- User profiles.
- Provider profiles.
- Organization profiles.
- Food listing management.
- Food discovery.
- Food reservations.
- Collection status management.
- Notifications.
- Basic administration.

## 10. Features Excluded Initially

The following are outside the initial release:

- Online payment processing.
- Delivery driver management.
- Complex logistics and route optimization.
- AI food recognition.
- Native mobile applications.
- Microservices.
- Real-time chat.

These features may be reconsidered in future releases through an approved scope change.

## 11. Technology Overview

### Frontend
- React
- Vite
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express
- TypeScript

### Database
- MongoDB Atlas
- Mongoose

### Validation and Security
- Zod
- JWT
- HTTP-only cookies
- bcrypt

### Testing
- Vitest
- Supertest
- Playwright

### Hosting
- Vercel
- Railway

## 12. Architecture

FoodSave follows a modular monolithic architecture.

The project uses a monorepo structure containing separate frontend and backend applications.

The frontend handles user interfaces and client-side interactions.

The backend handles business logic, authentication, authorization, validation, and database operations.

MongoDB stores application data.

## 13. Quality Requirements

FoodSave must prioritize:

- Security.
- Reliability.
- Maintainability.
- Performance.
- Accessibility.
- Responsive design.
- Data integrity.
- Strong typing.
- Testability.

Critical business operations must be validated and enforced on the backend.

## 14. Food Safety Considerations

Food listings should communicate relevant food safety information, including:

- Preparation or production information.
- Collection deadlines.
- Storage requirements.
- Allergen information.

Providers are responsible for supplying accurate listing information.

Applicable Sri Lankan food safety requirements must be researched before public launch.

## 15. Development Principles

- Documentation-first development.
- Modular and maintainable code.
- TypeScript throughout the application.
- Backend-enforced business rules.
- Secure handling of user data.
- Automated testing where appropriate.
- Controlled architectural decisions.
- Small and verifiable development steps.

## 16. Current Project Status

**Current milestone:** Milestone 0 — Documentation Foundation

**Application implementation:** Not started.

**Next objective:** Complete and review the foundational project documentation before application development.
