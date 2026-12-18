# FoodSave — Testing Strategy

## 1. Purpose

Testing is part of development, not something we do after finishing the entire application.

FoodSave will use multiple levels of testing to verify correctness, reliability, security, and maintainability.

Tests must be added throughout development and executed after every meaningful implementation stage.

## 2. Testing Levels

### 2.1 Unit Testing

Test individual functions and business logic independently.

Examples:
- Validate reservation quantities.
- Validate listing data.
- Test reservation status transition rules.
- Test utility functions.
- Test input validation schemas.

### 2.2 Integration Testing

Test interactions between application components and services.

Examples:
- Verify that an Express endpoint correctly saves a food listing in MongoDB.
- Verify that services interact correctly with Mongoose models.
- Verify authentication middleware with protected routes.
- Verify reservation operations against the database.

### 2.3 API Testing

Test HTTP requests and responses.

Examples:
- Successful registration.
- Login with valid credentials.
- Login with invalid credentials.
- Unauthorized access.
- Invalid request data.
- Role-based access restrictions.
- Reservation creation and status updates.

### 2.4 Frontend Testing

Test frontend components, forms, and user interactions.

Examples:
- Form validation.
- Login and registration interactions.
- Food listing display.
- Reservation actions.
- Loading, error, and empty states.
- Role-specific navigation and dashboard behavior.

### 2.5 End-to-End Testing

Use Playwright to test complete user workflows.

Example workflow:

Provider creates listing → Recipient books food → Provider accepts reservation → Recipient collects food.

E2E tests should verify that the complete workflow works across the frontend and backend.

## 3. Testing Tools

The planned testing tools are:

| Area | Tool |
|---|---|
| Unit testing | Vitest |
| Integration testing | Vitest |
| API testing | Supertest |
| End-to-end testing | Playwright |

The tools should be configured according to the approved technology stack.

Do not introduce additional testing frameworks without a clear reason and approval.

## 4. Important Test Cases

| Test | Expected result |
|---|---|
| Register with valid data | Account created |
| Register with existing email | Rejected |
| Login with incorrect password | Rejected |
| Individual creates food listing | Forbidden |
| Provider creates food listing | Success |
| Reserve available quantity | Success |
| Reserve more than available | Rejected |
| Reserve same quantity concurrently | No overbooking |
| Provider accepts reservation | Status updated |
| Recipient accesses another user's private booking | Forbidden |
| Expired listing receives new booking | Rejected |

## 5. Authentication and Authorization Testing

Verify that:

- Valid users can authenticate.
- Invalid credentials are rejected.
- Protected endpoints reject unauthenticated requests.
- Users cannot access resources belonging to other users without permission.
- Individual users cannot perform provider-only actions.
- Provider and organization permissions are enforced.
- Administrative operations are restricted to authorized administrators.
- Logout invalidates the appropriate authentication session or token state.

Authorization must be enforced by the backend, not only by frontend navigation or visibility.

## 6. Food Listing Testing

Verify that:

- Valid listings can be created by authorized providers.
- Invalid listing data is rejected.
- Required fields are validated.
- Quantity values are valid.
- Collection deadlines are enforced.
- Expired listings cannot receive new reservations.
- Listing ownership is enforced.
- Listing updates and status changes follow the approved rules.

## 7. Reservation Testing

Reservation functionality requires particular attention because incorrect behavior can cause overbooking or incorrect food quantities.

Verify that:

- Available quantities can be reserved.
- Reservations exceeding available quantities are rejected.
- Concurrent reservation requests cannot overbook a listing.
- Reservation status transitions follow the approved workflow.
- Unauthorized users cannot manage another user's reservation.
- Rejected or cancelled reservations restore quantities correctly.
- Expired reservations are handled correctly.
- Completed reservations cannot be incorrectly reused.

Test reservation logic under concurrent requests, not only sequential requests.

## 8. Test Execution During Development

Tests must be run after every meaningful implementation stage.

For each feature:

1. Write or update relevant tests.
2. Run unit tests.
3. Run relevant integration and API tests.
4. Run frontend tests where applicable.
5. Run E2E tests for important user workflows.
6. Review failures.
7. Fix identified issues.
8. Run the relevant tests again.

Do not consider a feature complete while relevant tests are failing.

## 9. Regression Testing

When fixing a bug:

- Identify the cause.
- Add a test that reproduces the issue where practical.
- Apply the correction.
- Verify the new test passes.
- Run relevant existing tests to detect regressions.

## 10. Test Quality Requirements

Tests should be:

- Clear and readable.
- Focused on one behavior.
- Repeatable.
- Independent where practical.
- Meaningful to the feature being tested.
- Maintainable.

Avoid tests that only verify implementation details without checking meaningful behavior.

## 11. Definition of Testing Completion

A feature's testing is complete when:

- Relevant test cases exist.
- Important success cases are covered.
- Important failure cases are covered.
- Authorization boundaries are tested.
- Relevant edge cases are tested.
- Tests have been executed.
- Failures have been investigated and resolved.
- Regression risks have been considered.

## 12. Testing Principle

Testing is a continuous part of FoodSave development.

We will not wait until the entire application is finished to begin testing.