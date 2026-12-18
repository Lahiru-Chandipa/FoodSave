# FoodSave — Coding Standards

## 1. Purpose

This document defines the coding standards that must be followed throughout FoodSave.

The objective is to maintain clean, readable, maintainable, efficient, modular, reusable, and strongly typed code.

These standards apply to both frontend and backend development.

## 2. General Engineering Principles

Every developer and AI coding agent must:

- Write clean and readable code.
- Prefer simple solutions over unnecessary complexity.
- Use TypeScript consistently.
- Follow established project architecture.
- Keep modules focused on their responsibilities.
- Reuse existing functionality where appropriate.
- Avoid duplicated logic.
- Avoid unnecessary abstractions and overengineering.
- Handle errors and edge cases.
- Consider performance and resource usage.
- Follow existing naming conventions.
- Write or update tests for relevant changes.

## 3. Documentation-First Rule

Before modifying application code:

1. Read the root `AGENTS.md`.
2. Read the relevant project documentation.
3. Inspect the existing implementation.
4. Understand the current architecture and conventions.
5. Identify the files and modules affected.
6. Plan the implementation before editing.

Never assume that an existing feature or implementation works in a particular way without inspecting it.

## 4. TypeScript Standards

- Use TypeScript for frontend and backend code.
- Avoid `any` unless there is a documented and justified reason.
- Prefer explicit types for important function inputs and outputs.
- Use interfaces and types consistently.
- Keep types reusable where appropriate.
- Avoid unsafe type assertions.
- Handle nullable and optional values correctly.
- Use type-safe API request and response structures.

## 5. Naming Conventions

Use meaningful and descriptive names.

General conventions:

- Components: PascalCase.
- Classes and types: PascalCase.
- Variables and functions: camelCase.
- Constants: UPPER_SNAKE_CASE when appropriate.
- Files: follow the established naming convention of the relevant module.

Names should communicate their purpose.

Avoid unclear abbreviations and excessively generic names.

## 6. Frontend Standards

Frontend development must follow the established feature-based architecture.

Guidelines:

- Keep components focused and maintainable.
- Separate reusable UI components from feature-specific components.
- Avoid putting unrelated responsibilities into one component.
- Keep API communication separate from presentation logic where appropriate.
- Use shared types instead of duplicating type definitions.
- Handle loading, error, empty, and success states.
- Ensure responsive behavior.
- Follow the established design system.
- Use accessible semantic HTML.
- Avoid unnecessary re-renders and expensive computations.

## 7. Backend Standards

Backend development must follow the established modular monolith architecture.

Guidelines:

- Keep business logic in the appropriate service layer.
- Keep controllers focused on handling HTTP requests and responses.
- Keep routes focused on endpoint definitions and middleware.
- Validate incoming data on the server.
- Never trust frontend validation or authorization.
- Use centralized error handling.
- Keep database operations within the appropriate module responsibilities.
- Protect resources with authentication and authorization.
- Avoid exposing internal errors or sensitive information.

## 8. API Standards

- Follow the `/api/v1` API convention.
- Use consistent HTTP methods and status codes.
- Validate request parameters, query strings, and bodies.
- Keep response structures consistent.
- Use meaningful error messages without exposing sensitive details.
- Enforce authorization on protected operations.
- Avoid duplicating business logic across endpoints.
- Document API changes.

## 9. Database Standards

- Follow the approved MongoDB and Mongoose database design.
- Keep schemas and models consistent with the database documentation.
- Use appropriate validation.
- Add indexes where justified by query patterns.
- Avoid unnecessary database queries.
- Handle database errors safely.
- Preserve data integrity during updates.
- Prevent reservation overbooking through safe server-side database operations.
- Do not change database relationships without approval and documentation updates.

## 10. Validation and Error Handling

- Use Zod for input validation.
- Validate critical data on the backend.
- Handle expected errors explicitly.
- Use centralized error handling.
- Avoid silently swallowing errors.
- Return appropriate HTTP status codes.
- Do not expose stack traces, secrets, or internal implementation details to users.
- Provide useful error context in safe development logs.

## 11. Security Standards

- Never commit secrets or credentials.
- Never expose private environment variables to frontend code.
- Hash passwords using the approved password-hashing approach.
- Follow the approved authentication architecture.
- Enforce role-based authorization on the backend.
- Validate and sanitize untrusted input where appropriate.
- Protect sensitive endpoints with appropriate rate limiting.
- Follow secure cookie and CORS configuration.
- Validate file uploads.
- Avoid logging passwords, tokens, or sensitive personal information.

Refer to `06_AUTHENTICATION_SECURITY.md` for the security architecture.

## 12. Code Reusability and Modularity

- Reuse existing utilities, components, services, and types.
- Avoid unnecessary duplication.
- Keep each module responsible for a clear area of functionality.
- Avoid circular dependencies.
- Do not create abstractions without a real need.
- Keep dependencies between modules clear.
- Prefer composition and small focused functions.

## 13. Performance Standards

Consider performance when implementing features.

- Avoid unnecessary database queries.
- Avoid unnecessary frontend re-renders.
- Avoid loading large resources without a reason.
- Use pagination for large datasets where appropriate.
- Optimize image handling.
- Avoid unnecessary dependencies.
- Consider memory and resource usage.
- Do not sacrifice maintainability for premature optimization.

## 14. Testing Standards

- Write tests for important business logic.
- Test validation and error cases.
- Test authorization boundaries.
- Test reservation quantity and state transitions.
- Add regression tests when fixing bugs.
- Run relevant tests before considering work complete.

Refer to `11_TESTING_STRATEGY.md` for the testing approach.

## 15. AI Coding Agent Requirements

Every AI coding agent must:

1. Act as a senior software engineer.
2. Read relevant documentation before coding.
3. Inspect the existing implementation before editing.
4. Never make architectural changes without approval.
5. Follow existing naming and coding conventions.
6. Produce clean, modular, reusable, strongly typed code.
7. Avoid duplication and unnecessary abstractions.
8. Handle errors and edge cases.
9. Consider security and performance.
10. Write or update relevant tests.
11. Explain what was changed and why.
12. Explain important engineering decisions and trade-offs.
13. Provide exact verification commands.
14. Update documentation when implementation or decisions change.

## 16. Architecture Change Control

The following decisions require review and approval before modification:

- Database architecture and relationships.
- Authentication architecture.
- API conventions.
- Hosting architecture.
- State management.
- External integrations.
- Core module boundaries.
- Technology stack.

Visual styling, layouts, dashboard widgets, animations, and non-critical UI organization may evolve within the established product direction.

## 17. Definition of Done

A code change is considered complete when:

- It follows the established architecture.
- It follows these coding standards.
- Relevant validation and error handling are implemented.
- Security implications have been considered.
- Relevant tests have been written or updated.
- Relevant tests have been executed.
- No known regression has been introduced.
- Documentation has been updated where necessary.
- The implementation and trade-offs have been explained.
- Exact verification steps have been provided.