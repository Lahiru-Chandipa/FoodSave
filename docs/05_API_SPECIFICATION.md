
# FoodSave — API Specification

## 1. API Overview

FoodSave uses REST APIs to enable communication between the React frontend and Node.js backend.

The API uses JSON for request and response bodies.

Base API path:

```text
/api/v1
```

All production API communication must use HTTPS.

## 2. API Design Principles

- Follow REST conventions.
- Use appropriate HTTP methods.
- Use consistent response structures.
- Validate incoming requests.
- Enforce backend authentication and authorization.
- Return appropriate HTTP status codes.
- Handle errors centrally.
- Avoid exposing sensitive information.

## 3. Authentication Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| POST | /auth/register | Register an account |
| POST | /auth/login | Authenticate a user |
| POST | /auth/logout | End the authenticated session |
| GET | /auth/me | Retrieve the current authenticated user |

## 4. User Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | /users/me | Retrieve current user profile |
| PATCH | /users/me | Update current user profile |

Additional user management endpoints may be introduced when required.

## 5. Provider Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | /providers/:id | Retrieve provider profile |
| PATCH | /providers/me | Update provider profile |

Provider operations must verify profile ownership and permissions.

## 6. Organization Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | /organizations/:id | Retrieve organization profile |
| PATCH | /organizations/me | Update organization profile |

Organization operations must verify profile ownership and permissions.

## 7. Food Listing Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | /listings | Browse and search listings |
| GET | /listings/:id | Retrieve listing details |
| POST | /listings | Create a listing |
| PATCH | /listings/:id | Update a listing |
| DELETE | /listings/:id | Remove or deactivate a listing |

Listing creation and modification require appropriate provider permissions.

## 8. Reservation Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| POST | /reservations | Create reservation request |
| GET | /reservations/my | Retrieve current user's reservations |
| PATCH | /reservations/:id/accept | Accept reservation |
| PATCH | /reservations/:id/reject | Reject reservation |
| PATCH | /reservations/:id/cancel | Cancel reservation |
| PATCH | /reservations/:id/collect | Mark food as collected |

Reservation operations must enforce valid state transitions and quantity integrity.

## 9. Notification Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | /notifications | Retrieve user notifications |

Additional notification operations may be introduced when required.

## 10. Administration Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| GET | /admin/dashboard | Retrieve administrative dashboard data |

Additional administrative endpoints will be defined when moderation and management features are implemented.

## 11. Example: Create Food Listing

Frontend request:

```typescript
const response = await api.post("/listings", {
  foodName: "Fresh Bread",
  category: "bakery",
  quantity: {
    total: 50,
    unit: "loaves"
  },
  priceType: "free",
  price: 0
});
```

Backend route example:

```typescript
router.post(
  "/",
  authenticate,
  authorize("provider"),
  validateRequest(createListingSchema),
  createListing
);
```

The controller handles the HTTP request and delegates business logic to the service.

The service interacts with the Mongoose model.

These are architectural examples, not implemented application code.

## 12. HTTP Status Codes

Use appropriate HTTP status codes.

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 204 | Successful request with no response body |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Permission denied |
| 404 | Resource not found |
| 409 | Resource conflict |
| 422 | Validation failure, where appropriate |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

The exact status code must reflect the actual failure.

## 13. Response Format

Successful response example:

```json
{
  "success": true,
  "message": "Food listing created successfully",
  "data": {
    "id": "example-id",
    "foodName": "Fresh Bread"
  }
}
```

Error response example:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "foodName",
      "message": "Food name is required"
    }
  ]
}
```

These are proposed response examples. The final shared response contract must be established before implementation.

Never expose stack traces, database credentials, tokens, or internal sensitive information in API responses.

## 14. Authentication and Authorization

Protected endpoints must use backend authentication middleware.

Authorization must verify the user's actual permissions.

Frontend route protection is not sufficient.

Cookie, CORS, CSRF, and JWT handling must follow the approved security architecture.

## 15. Request Validation

Zod will validate incoming request data.

Validation must cover:

- Required fields.
- Data types.
- String lengths.
- Numeric boundaries.
- Object structures.
- Valid identifiers.
- Allowed enum values.
- Business-specific constraints.

Critical business rules must also be enforced in the service layer.

## 16. Listing Search and Pagination

Listing discovery should support appropriate filtering and pagination.

Potential filters:

- Food category.
- Location.
- Listing status.
- Collection deadline.
- Pricing type.

Query parameters and pagination conventions will be finalized before implementation.

## 17. API Versioning

The initial API version is:

```text
/api/v1
```

Breaking API changes should be handled through an approved versioning strategy.

## 18. API Security

- Validate all incoming data.
- Enforce authentication where required.
- Enforce role and ownership permissions.
- Apply appropriate rate limiting.
- Restrict CORS origins.
- Protect cookie-based authentication.
- Never trust frontend authorization.
- Avoid leaking internal errors.

## 19. API Documentation Maintenance

When an endpoint is implemented or changed:

- Update this document.
- Document request parameters.
- Document request body schemas.
- Document successful responses.
- Document error responses.
- Document required permissions.
- Add relevant API tests.

## 20. Current Status

**API architecture:** Defined.

**Endpoint plan:** Documented.

**Implementation:** Not started.

**Final response contract:** To be confirmed during backend foundation development.
