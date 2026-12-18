
# FoodSave — Authentication and Security

## 1. Purpose

This document defines the authentication, authorization, application security, and food safety requirements for FoodSave.

Security must be considered throughout development, not added after implementation.

## 2. Security Principles

- Protect personal information.
- Never expose credentials or secrets.
- Enforce authorization on the backend.
- Validate all untrusted input.
- Use secure authentication practices.
- Protect database operations.
- Handle errors without exposing sensitive details.
- Maintain traceability for important operations.

## 3. Password Security

FoodSave will use bcrypt for password hashing.

Requirements:

- Never store plaintext passwords.
- Hash passwords before database storage.
- Use an appropriate bcrypt work factor.
- Verify passwords using secure comparison methods.
- Never return password hashes through API responses.
- Never log passwords.

## 4. Authentication Architecture

The approved baseline is JWT-based authentication using secure HTTP-only cookies.

The implementation must carefully evaluate:

- Cookie security.
- SameSite policy.
- Secure cookie settings in production.
- CORS credentials.
- CSRF protection where applicable.
- Token expiration.
- Logout behavior.
- Token invalidation strategy.

Authentication tokens must not be stored in browser local storage as a default shortcut.

The final cookie and token configuration must be reviewed before implementation.

## 5. Authorization

FoodSave will use role-based access control.

Initial user categories:

- Provider
- Organization
- Individual
- Administrator

Requirements:

- Verify authentication before protected operations.
- Check permissions on the backend.
- Validate resource ownership.
- Prevent users from accessing another user's private resources.
- Restrict administrative operations.
- Never trust frontend role checks.

Frontend route protection is only for user experience.

## 6. Input Validation

Zod will be used for request validation.

All critical backend operations must validate:

- Required fields.
- Data types.
- String lengths.
- Numeric limits.
- Object structures.
- Identifiers.
- Allowed values.
- Business constraints.

Mongoose schema validation must also be used where appropriate.

Never assume frontend validation is sufficient.

## 7. API Security

The backend should implement:

- Helmet security headers.
- Rate limiting.
- Restrictive CORS configuration.
- Centralized error handling.
- Secure request validation.
- Appropriate HTTP status codes.
- Safe error responses.

Only approved frontend origins should be permitted in production.

## 8. Database Security

- Keep database credentials in environment variables.
- Never commit database connection strings.
- Restrict database access appropriately.
- Validate database identifiers and queries.
- Apply appropriate database permissions.
- Protect personal and sensitive information.
- Use secure production connection settings.

## 9. Environment Secrets

The following must never be committed:

- Database credentials.
- JWT secrets.
- API keys.
- Email service credentials.
- Cloudinary credentials.
- Private tokens.
- Production environment files.

Environment files must be excluded through `.gitignore`.

An `.env.example` file may contain placeholder values only.

## 10. File Upload Security

FoodSave will support food listing images.

Uploads must be validated for:

- Allowed MIME types.
- File extensions.
- File sizes.
- Actual file content where appropriate.
- Safe storage and access.

Never trust a filename or MIME type supplied by the client alone.

## 11. Logging and Error Handling

- Use centralized error middleware.
- Avoid exposing internal stack traces to clients.
- Never log passwords or authentication tokens.
- Avoid logging sensitive personal information unnecessarily.
- Record useful operational errors.
- Keep error responses consistent.

## 12. Food Safety Requirements

FoodSave handles food intended for human consumption.

The platform must not assume that surplus food is safe simply because a provider publishes it.

Listings must communicate relevant information:

- Food preparation or production information.
- Collection deadlines.
- Storage instructions.
- Allergen information.
- Collection and handling guidance.

Providers are responsible for supplying accurate food information.

## 13. Unsafe and Expired Listings

FoodSave must establish policies for:

- Expired listings.
- Recalled food.
- Reported unsafe food.
- Incorrect allergen information.
- Inaccurate collection information.
- Suspicious or misleading listings.

Appropriate reporting and moderation mechanisms must be implemented.

Unsafe or expired listings must not remain available for normal reservation.

Exact moderation workflows will be defined during administration feature development.

## 14. Sri Lankan Food Safety Compliance

Before public launch, research applicable Sri Lankan food safety, food handling, and donation requirements.

The platform's policies and listing requirements must be reviewed against applicable regulations.

Do not assume that technical implementation alone establishes legal compliance.

## 15. Security Testing

Testing should include:

- Invalid login attempts.
- Duplicate account registration.
- Unauthorized API access.
- Role permission violations.
- Resource ownership violations.
- Invalid request data.
- Rate limiting.
- Unsafe file uploads.
- Reservation quantity manipulation.
- Sensitive information exposure.

## 16. Security Change Policy

Changes to authentication architecture, authorization, token handling, security dependencies, and sensitive data handling require user review and approval.

Document approved changes.

## 17. Current Status

**Authentication:** Architecture documented.

**Security:** Requirements documented.

**Food safety:** Initial requirements documented.

**Implementation:** Not started.

**Public launch compliance review:** Pending.
