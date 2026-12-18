
# FoodSave — Product Requirements

## 1. Purpose

This document defines the functional and non-functional requirements for FoodSave.

FoodSave connects surplus food providers with individuals, charitable organizations, and community groups that can reserve and collect surplus food.

The platform focuses on food redistribution and reservations, not food delivery.

## 2. User Categories

### 2.1 Food Providers

Restaurants, bakeries, cafes, hotels, and other food businesses.

Requirements:
- Register and manage a user account.
- Maintain an associated provider profile.
- Publish surplus food listings.
- Update and manage their own listings.
- Specify available quantities and collection conditions.
- Receive reservation requests.
- Accept or reject reservation requests.
- Coordinate collections.
- Mark food as collected.

### 2.2 Organizations

Charities, NGOs, community groups, and other eligible organizations.

Requirements:
- Register and manage a user account.
- Maintain an associated organization profile.
- Browse available food listings.
- Search and filter food listings.
- View listing and collection information.
- Request food reservations.
- Manage their reservations.
- Coordinate food collections.

### 2.3 Individual Recipients and Volunteers

Individual users who access available surplus food or assist with collection and redistribution.

Requirements:
- Register and manage an account.
- Browse available food listings.
- Search and filter listings.
- View food and collection details.
- Request available food.
- Track reservation status.
- Coordinate collection.

### 2.4 Administrators

Platform administrators responsible for platform oversight.

Requirements:
- Manage user accounts.
- Verify providers and organizations.
- Monitor food listings and reservations.
- Review reported listings.
- Handle suspicious accounts and misuse.
- Monitor platform activity.
- View platform analytics.

## 3. Account and Profile Requirements

- User accounts and user roles must be separate concepts.
- Provider profiles must be associated with user accounts.
- Organization profiles must be associated with user accounts.
- Account information must not be duplicated unnecessarily.
- Users must only access operations permitted by their authorization.
- Administrative permissions must be enforced by the backend.

## 4. Authentication Requirements

The platform must support:

- User registration.
- User login.
- Authentication of protected requests.
- Logout.
- Secure password storage.
- Authorization based on permissions and roles.

Authentication must follow the approved architecture using JWT and secure HTTP-only cookies.

Password hashing must use bcrypt.

Security-sensitive operations must be validated on the backend.

## 5. Food Listing Requirements

### 5.1 Listing Creation

Authorized food providers must be able to publish surplus food.

Each listing must support:

- Food name.
- Description.
- Food category.
- Food images.
- Available quantity.
- Quantity unit.
- Preparation or production information.
- Collection start time.
- Collection deadline.
- Pickup address.
- Storage conditions.
- Allergen information.
- Free or discounted pricing.
- Listing status.

### 5.2 Listing Management

Providers must be able to:
- View their listings.
- Update their listings.
- Manage availability.
- Monitor reservations associated with listings.

Providers must not modify listings owned by other providers.

### 5.3 Listing Discovery

Recipients must be able to:
- Browse available food.
- Search for food listings.
- Filter listings by relevant categories.
- Search by location.
- View complete listing details.

Only appropriate available listings should be presented as reservable.

## 6. Pricing Requirements

FoodSave supports two pricing options:

### Free Food

Providers can donate surplus food without charging recipients.

### Discounted Food

Providers can offer surplus food at a reduced price.

Online payment processing is not part of the initial release.

## 7. Reservation Requirements

### 7.1 Reservation Creation

Recipients must be able to request available food.

The backend must:
- Validate the requested quantity.
- Check current availability.
- Prevent overbooking.
- Associate the reservation with the correct user and listing.
- Record the reservation status.

### 7.2 Reservation Management

Food providers must be able to review reservation requests and accept or reject them.

Recipients must be able to view and track their reservations.

### 7.3 Reservation Statuses

The initial reservation workflow is:

Available → Pending → Accepted / Rejected → Confirmed → Collected → Completed / Cancelled / Expired

Only valid state transitions must be permitted.

### 7.4 Quantity Integrity

The reservation system must:

- Prevent two recipients from reserving the same available quantity.
- Enforce quantity checks on the backend.
- Correctly update available quantities.
- Restore quantities after rejection, cancellation, or expiry where applicable.
- Handle concurrent reservation requests safely.

## 8. Communication Requirements

The platform should support communication needed to coordinate reservations and collections.

Recipients should be able to contact providers after a reservation is accepted.

Real-time chat is excluded from the initial release.

## 9. Notification Requirements

The platform should notify users about important reservation updates.

Notifications should support relevant events such as:
- New reservation requests.
- Reservation acceptance.
- Reservation rejection.
- Reservation confirmation.
- Collection-related updates.
- Reservation cancellation or expiry.

## 10. Administration Requirements

Administrators should have the ability to:
- Manage accounts.
- Verify providers.
- Verify organizations.
- Monitor listings.
- Review reports.
- Monitor reservations.
- View platform activity and analytics.

Administrative actions must be protected by backend authorization.

## 11. Analytics Requirements

The platform should support monitoring of:

- Total food listings.
- Total quantity of food redistributed.
- Successful collections.
- Active food providers.
- Registered organizations.
- Successful reservations.
- Estimated food waste prevented.

These metrics will support future administrative dashboards.

## 12. Non-Functional Requirements

### Security
- Protect authentication credentials.
- Enforce backend authorization.
- Validate untrusted input.
- Protect sensitive user information.
- Never expose environment secrets.

### Reliability
- Preserve reservation and quantity integrity.
- Handle invalid operations safely.
- Provide consistent error handling.

### Performance
- Avoid unnecessary database queries.
- Use appropriate database indexes.
- Keep frontend and backend operations efficient.

### Maintainability
- Follow modular architecture.
- Use TypeScript.
- Keep responsibilities clearly separated.
- Avoid duplicated business logic.
- Maintain relevant documentation.

### Usability
- Provide a clear and accessible interface.
- Support responsive layouts.
- Make food discovery and reservation straightforward.

## 13. Food Safety Requirements

Food listings must communicate relevant information, including:

- Preparation or production information.
- Collection deadlines.
- Storage instructions.
- Allergen information.

Providers are responsible for supplying accurate listing information.

Applicable Sri Lankan food safety requirements must be researched before public launch.

## 14. Initial Release Exclusions

The following are excluded from the initial release:

- Online payment processing.
- Delivery driver management.
- Complex logistics and route optimization.
- AI food recognition.
- Native mobile applications.
- Microservices.
- Real-time chat.

Any addition to this scope requires review and approval.

## 15. Requirement Governance

- Product requirements must remain consistent with the approved FoodSave Notion documentation.
- Changes to core business rules require user approval.
- Implementation must not silently change product behavior.
- Relevant documentation and tests must be updated when approved requirements change.

## 16. Current Status

**Milestone:** 0 — Documentation Foundation

**Status:** Requirements documented; implementation not started.
