# FoodSave — Design System

## 1. Purpose

This document defines the initial visual design direction and reusable UI principles for FoodSave.

The goal is to create a modern, trustworthy social-impact platform that makes discovering and redistributing surplus food simple.

The design system should maintain consistency across public pages, dashboards, forms, and shared components.

These are initial design decisions. They may be refined during implementation without changing the agreed product direction.

## 2. Design Principles

The interface must be:

- Clean and modern.
- Easy to understand.
- Responsive across mobile, tablet, and desktop.
- Accessible.
- Consistent across all pages.
- Focused on discovering available food.
- Clear about important actions and reservation status.

Avoid unnecessary visual complexity and decorative elements that distract from the main user tasks.

## 3. Initial Visual Direction

| Element | Initial direction |
|---|---|
| Primary color | Forest green |
| Secondary color | Fresh green |
| Background | Off-white |
| Text | Dark charcoal |
| Typography | Inter |
| Components | Rounded cards and clean forms |
| Buttons | Clear primary and secondary actions |
| Layout | Responsive grid |
| Icons | Lucide icons |

These are the initial visual choices. Exact color values, typography scales, spacing values, and component specifications can be finalized during frontend implementation.

## 4. Color Guidelines

### Primary color
Use forest green as the main brand color.

Suitable uses:
- Primary buttons.
- Important actions.
- Active navigation states.
- Key interface highlights.

### Secondary color
Use fresh green to support the primary brand color.

Suitable uses:
- Secondary highlights.
- Positive status indicators.
- Supporting visual elements.

### Background
Use an off-white background to create a clean and comfortable interface.

### Text
Use dark charcoal for primary text to maintain readability.

### General rules
- Maintain sufficient contrast between text and backgrounds.
- Do not use color as the only way to communicate status.
- Keep the visual hierarchy consistent.
- Avoid introducing additional brand colors without a clear purpose.

## 5. Typography

The initial typeface is Inter.

Typography should provide:
- Clear page headings.
- Readable section headings.
- Comfortable body text.
- Consistent form labels.
- Legible supporting information.

Use a consistent hierarchy for headings, body text, labels, and helper text.

Avoid unnecessary font variations.

## 6. Components

The interface should use reusable components wherever appropriate.

Initial component direction:

- Rounded cards.
- Clean forms.
- Clear primary and secondary buttons.
- Consistent input fields.
- Reusable status indicators.
- Consistent navigation elements.
- Lucide icons.

Components should have predictable behavior and consistent styling.

Do not create duplicate components for the same purpose. Extend an existing reusable component when appropriate.

## 7. Buttons and Actions

Buttons must clearly communicate their purpose.

Use:
- Primary actions for the most important action on a page.
- Secondary actions for supporting actions.
- Destructive actions for operations such as deletion or cancellation.

Important actions should have clear labels.

Provide appropriate visual states, including:
- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading, where applicable.

Destructive or irreversible actions should be clearly distinguishable.

## 8. Layout and Responsiveness

Use responsive layouts that work across:

- Mobile.
- Tablet.
- Desktop.

Use responsive grids where appropriate.

Ensure that:
- Navigation remains usable on smaller screens.
- Food listings remain easy to browse.
- Forms are usable on touch devices.
- Dashboard content adapts to available screen space.
- Important actions remain accessible.

Do not assume that desktop layouts can simply be scaled down for mobile.

## 9. Icons

Use Lucide icons for interface icons.

Icons should:
- Have consistent sizing.
- Have consistent visual weight.
- Communicate recognizable actions or concepts.
- Include accessible labels when an icon is used without visible text.

Avoid mixing unrelated icon styles.

## 10. Accessibility

Accessibility is a requirement, not an optional enhancement.

The interface should:
- Use semantic HTML.
- Support keyboard navigation.
- Provide visible focus states.
- Use accessible form labels.
- Maintain readable contrast.
- Provide meaningful alternative text for informative images.
- Communicate errors clearly.
- Avoid relying only on color to communicate information.

## 11. Consistency

All pages should follow the same visual language.

Shared elements such as buttons, forms, cards, navigation, typography, and status indicators should remain consistent across the application.

Do not introduce page-specific styling that unnecessarily conflicts with the established design system.

## 12. Planned Interface Areas

### Public pages
- Home.
- Browse food.
- Food listing details.
- About FoodSave.
- How it works.
- Login.
- Registration.

### Individual dashboard
- Overview.
- Browse food.
- My reservations.
- Notifications.
- Profile.

### Provider dashboard
- Overview.
- My listings.
- Create listing.
- Manage reservations.
- Business profile.
- Analytics.

### Organization dashboard
- Overview.
- Browse food.
- Reservations.
- Distribution history.
- Organization profile.

### Admin dashboard
- Overview.
- Users.
- Providers.
- Organizations.
- Listings.
- Reservations.
- Reports.
- Analytics.

## 13. Implementation Rules

- Keep shared UI components reusable.
- Use consistent design tokens when implementing colors, spacing, typography, and other repeated values.
- Avoid hardcoding repeated design values across multiple components.
- Keep components focused and maintainable.
- Preserve responsive behavior.
- Follow accessibility requirements.
- Do not introduce a new UI library or design framework without approval.
- Refine visual details without changing agreed product requirements.

## 14. Future Refinement

The following details can be finalized during frontend implementation:

- Exact color codes.
- Typography scale.
- Spacing scale.
- Border radius values.
- Shadows.
- Component dimensions.
- Responsive breakpoints.
- Detailed component variants.

Any refinement should preserve the agreed FoodSave design direction.