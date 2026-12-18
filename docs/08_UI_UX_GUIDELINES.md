# FoodSave — UI/UX Guidelines

## 1. Purpose

This document defines the user interface and user experience guidelines for FoodSave.

FoodSave should feel like a modern, trustworthy social-impact platform that makes discovering and redistributing surplus food simple.

These guidelines apply to public pages and all user dashboards.

## 2. Core UX Principles

The interface must be:

- Clean and modern.
- Easy to understand.
- Responsive on mobile, tablet, and desktop.
- Accessible.
- Consistent across all pages.
- Focused on discovering available food.

Users should be able to understand the platform and its main actions without unnecessary complexity.

## 3. Navigation and Information Architecture

The application has different interface areas for different user categories.

### Public pages

- Home
- Browse food
- Food listing details
- About FoodSave
- How it works
- Login
- Registration

### Individual dashboard

- Overview
- Browse food
- My reservations
- Notifications
- Profile

### Provider dashboard

- Overview
- My listings
- Create listing
- Manage reservations
- Business profile
- Analytics

### Organization dashboard

- Overview
- Browse food
- Reservations
- Distribution history
- Organization profile

### Admin dashboard

- Overview
- Users
- Providers
- Organizations
- Listings
- Reservations
- Reports
- Analytics

Navigation must make the available sections understandable and easy to access.

## 4. Food Discovery Experience

Food discovery is a central part of FoodSave.

The interface should focus on helping users discover available surplus food.

The Browse Food experience should provide a clear way to view food listings.

Food listing details should be presented in an understandable format.

Specific search filters, sorting options, and listing card layouts will be defined during detailed feature design.

## 5. Dashboard Experience

Each user category has a different dashboard.

### Individual dashboard

Focus on:
- Overview.
- Discovering food.
- Managing personal reservations.
- Notifications.
- Profile information.

### Provider dashboard

Focus on:
- Overview.
- Managing food listings.
- Creating listings.
- Managing reservations.
- Business profile.
- Analytics.

### Organization dashboard

Focus on:
- Overview.
- Discovering food.
- Managing reservations.
- Distribution history.
- Organization profile.

### Admin dashboard

Focus on:
- Overview.
- User management.
- Provider management.
- Organization management.
- Listing management.
- Reservation management.
- Reports.
- Analytics.

Dashboard content and navigation must reflect the user's authorized role.

## 6. Forms and User Input

Forms should follow the agreed design direction:

- Clean forms.
- Clear labels.
- Understandable actions.
- Consistent styling.
- Accessible controls.

Form validation and detailed field-level behavior should be defined alongside each feature.

## 7. Responsive Design

The application must support:

- Mobile.
- Tablet.
- Desktop.

Layouts should adapt to the available screen size.

Food discovery, navigation, forms, and dashboard features must remain usable across supported devices.

## 8. Accessibility

Accessibility must be considered throughout the interface.

Follow these principles:

- Use semantic HTML.
- Support keyboard navigation.
- Provide visible focus states.
- Maintain readable text and sufficient contrast.
- Use accessible form labels.
- Provide meaningful alternative text for informative images.
- Communicate errors clearly.
- Do not rely only on color to communicate information.

## 9. Visual Consistency

Follow the initial design direction:

- Forest green as the primary color.
- Fresh green as the secondary color.
- Off-white backgrounds.
- Dark charcoal text.
- Inter typography.
- Rounded cards.
- Clean forms.
- Responsive grid layouts.
- Lucide icons.

Refer to `07_DESIGN_SYSTEM.md` for the visual design specifications.

## 10. UX Design Decisions Still to Be Defined

The following details are not yet specified in the current project design documentation:

- Detailed page wireframes.
- Exact navigation layouts.
- Mobile navigation behavior.
- Food listing card structure.
- Search and filtering interactions.
- Empty states.
- Loading states.
- Error states.
- Confirmation dialogs.
- Detailed form interaction flows.
- Dashboard widget arrangements.

These should be designed during the relevant feature implementation rather than assumed in advance.

## 11. Implementation Guidelines

- Maintain consistent navigation and page structure.
- Reuse shared UI components.
- Keep interfaces responsive.
- Follow accessibility requirements.
- Keep user workflows simple and understandable.
- Ensure dashboard access follows authorization rules.
- Avoid unnecessary UI complexity.
- Follow `07_DESIGN_SYSTEM.md` for visual consistency.
- Do not change agreed product requirements through UI implementation decisions.

## 12. Future Refinement

These guidelines may be refined as individual features are designed and implemented.

Any significant UX decision that changes an agreed product workflow or architecture must be reviewed before implementation.