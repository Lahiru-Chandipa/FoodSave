
# FoodSave — Database Design

## 1. Database Overview

FoodSave uses MongoDB Atlas as its primary database and Mongoose as its Object Data Modeling (ODM) library.

The database stores user accounts, provider profiles, organization profiles, food listings, reservations, notifications, and reports.

The design prioritizes data integrity, security, maintainability, and reliable reservation operations.

## 2. Database Collections

The initial database contains the following collections:

| Collection | Responsibility |
|---|---|
| users | User accounts, credentials, roles, and account status |
| providerProfiles | Restaurant, bakery, and business information |
| organizationProfiles | Charity and community organization information |
| foodListings | Surplus food information and availability |
| reservations | Reservation requests, quantities, and status history |
| notifications | Reservation and account notifications |
| reports | User complaints and moderation records |

## 3. Collection Design

### 3.1 Users Collection

Stores account information.

Example document:

```json
{
  "_id": "ObjectId",
  "name": "John Silva",
  "email": "john@example.com",
  "password": "HASHED_PASSWORD",
  "role": "individual",
  "phone": "0771234567",
  "isEmailVerified": false,
  "accountStatus": "active",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Requirements:

- Email addresses must be unique.
- Passwords must be hashed using bcrypt.
- Plaintext passwords must never be stored.
- Account status must be controlled.
- Role and account identity must be handled separately from associated business profiles.

Initial role values:

- provider
- organization
- individual
- admin

Initial account statuses:

- active
- suspended
- deactivated

Exact schema constraints will be finalized during implementation.

### 3.2 Provider Profiles Collection

Stores food business information.

Example document:

```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "businessName": "Fresh Bake Bakery",
  "businessType": "bakery",
  "description": "Local bakery",
  "address": {
    "street": "Main Street",
    "city": "Colombo",
    "district": "Colombo"
  },
  "contactNumber": "0771234567",
  "verificationStatus": "pending",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Requirements:

- Each profile must reference its associated user.
- Profile ownership must be verified by the backend.
- Verification status must be controlled.
- Users must not modify another provider's profile.

### 3.3 Organization Profiles Collection

Stores charity and community organization information.

Example document:

```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "organizationName": "Hope Foundation",
  "organizationType": "charity",
  "description": "Community food support",
  "address": {
    "city": "Colombo",
    "district": "Colombo"
  },
  "verificationStatus": "pending",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Requirements:

- Each organization profile must reference its associated user.
- Verification status must be controlled.
- Profile ownership must be validated.

### 3.4 Food Listings Collection

Stores surplus food published by providers.

Example document:

```json
{
  "_id": "ObjectId",
  "providerId": "ObjectId",
  "foodName": "Fresh Bread",
  "description": "Surplus bread from today's production",
  "category": "bakery",
  "quantity": {
    "total": 50,
    "available": 50,
    "unit": "loaves"
  },
  "priceType": "free",
  "price": 0,
  "collectionWindow": {
    "start": "Date",
    "end": "Date"
  },
  "storageInstructions": "Keep refrigerated",
  "allergens": ["gluten"],
  "status": "available",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Requirements:

- Every listing must reference its provider.
- Available quantity must never be negative.
- Available quantity must not exceed total quantity.
- Collection deadlines must be valid.
- Price must match the selected pricing type.
- Listing ownership must be validated.
- Food safety information must be stored accurately.

### 3.5 Reservations Collection

Stores food reservation requests.

Example document:

```json
{
  "_id": "ObjectId",
  "listingId": "ObjectId",
  "providerId": "ObjectId",
  "recipientId": "ObjectId",
  "quantityRequested": 30,
  "status": "pending",
  "collectionDetails": {
    "scheduledAt": null,
    "collectedAt": null
  },
  "statusHistory": [],
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

Requirements:

- Every reservation must reference its listing.
- Provider and recipient references must be valid.
- Requested quantity must be positive.
- Reservation status must follow valid transitions.
- Status changes should be traceable.
- Unauthorized users must not modify reservations.

## 4. Reservation Status Values

The initial workflow is:

Available → Pending → Accepted / Rejected → Confirmed → Collected → Completed / Cancelled / Expired

The database implementation must enforce valid state transitions through backend business logic.

Invalid transitions must be rejected.

## 5. Notifications Collection

Stores notifications associated with user accounts.

The initial notification categories include:

- Reservation requests.
- Reservation acceptance.
- Reservation rejection.
- Reservation confirmation.
- Collection updates.
- Reservation cancellation.
- Reservation expiry.

Notification schema details will be finalized during implementation.

## 6. Reports Collection

Stores reports and complaints submitted for administrative review.

Potential report information:

- Reporting user.
- Reported listing or account.
- Report category.
- Description.
- Review status.
- Administrative notes.
- Creation and resolution timestamps.

Detailed moderation rules will be defined when the administration module is implemented.

## 7. Database Relationships

The initial relationships use MongoDB ObjectId references.

```text
users
  |
  | 1-to-1 or associated profile
  |
  +------ providerProfiles
  |
  +------ organizationProfiles
  |
  +------ reservations (recipient)
  |
  +------ notifications
  |
  +------ reports

providerProfiles
  |
  +------ foodListings
              |
              +------ reservations
                         |
                         +------ statusHistory
```

The exact cardinality and uniqueness constraints will be enforced through schema design and indexes.

## 8. Indexing Strategy

Indexes will support frequently used queries.

Potential indexes include:

### Users
- Unique email index.
- Role index where required.
- Account status index where required.

### Provider Profiles
- User ID index.
- Verification status index where required.

### Organization Profiles
- User ID index.
- Verification status index where required.

### Food Listings
- Listing status.
- Category.
- Provider ID.
- Collection deadline.
- Location-related fields.

### Reservations
- Listing ID.
- Recipient ID.
- Provider ID.
- Reservation status.
- Creation date.

Indexes must be selected based on actual query patterns and performance measurements.

Avoid unnecessary indexes because they increase storage and write overhead.

## 9. Reservation Data Integrity

Preventing overbooking is a critical requirement.

Example:

- Available quantity: 10 portions.
- Recipient A requests 8 portions.
- Recipient B requests 8 portions.
- Both requests must not consume the same available quantity.

The backend must use atomic database operations to protect quantity updates.

Where multiple related writes must succeed or fail together, evaluate MongoDB transactions and the database deployment requirements.

Quantity updates must be correctly handled when reservations are:

- Accepted.
- Rejected.
- Cancelled.
- Expired.

The exact reservation quantity lifecycle must be finalized before implementing the reservation module.

## 10. Data Validation

Validation must exist at multiple appropriate levels:

- Zod request validation.
- Mongoose schema validation.
- Backend business rule validation.
- Database constraints and atomic operations where applicable.

Never trust data simply because it came from the frontend.

## 11. Timestamps and Auditing

Important collections should maintain appropriate timestamps.

Use creation and update timestamps where applicable.

Reservation status changes should be recorded so that important booking activity can be traced.

## 12. Security Requirements

- Never store plaintext passwords.
- Protect personal information.
- Validate profile ownership.
- Enforce backend authorization.
- Restrict access to sensitive account information.
- Never expose database credentials.
- Store connection strings in environment variables.

## 13. Schema Evolution

Database schemas may evolve as features are implemented.

Any significant change to collection relationships, reservation consistency, or data ownership requires review and approval.

Approved changes must be documented.

## 14. Current Status

**Database:** MongoDB Atlas with Mongoose.

**Collections:** Initial design documented.

**Implementation:** Not started.

**Further refinement:** Required during the relevant feature milestones.
