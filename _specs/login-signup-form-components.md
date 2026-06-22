# Specification: Login and Sign Up Form Components

## 1. Overview

**Project / Feature Name:** Login and Sign Up Form Components\
**Owner:** Raphael\
**Date:** 2026-06-21\
**Version:** 1.0\
**Status:** Draft

### Goal

Extract the login form into a standalone `LoginForm` component and create a new `SignUpForm` component. Both forms manage their own field state with React's `useState` and log submitted credentials to the browser console.

### Success Criteria

-   The login page renders a `LoginForm` component instead of inline form markup.
-   A `SignUpForm` component exists and renders on the sign-up page.
-   Submitting either form logs `{ username, password }` to the browser console.
-   Each form controls its input state via `useState`.
-   No regressions on existing page layouts or styles.

------------------------------------------------------------------------

## 2. Context

### Background

The login page currently has its form markup written inline inside the page file. There is no reusable form component, and the sign-up page lacks a functional form altogether. Componentizing both forms improves maintainability, enables future validation logic to be co-located, and aligns the codebase with the project's component-driven architecture.

### Constraints

-   Technical: Must use React `useState` for form state — no external form libraries.
-   Technical: Console logging is a temporary stub; no real auth integration in this iteration.
-   Business: No changes to routing or page URLs.
-   Time: None specified.

------------------------------------------------------------------------

## 3. Scope

### In Scope

-   Extract the login form markup from the login page into a `LoginForm` component.
-   Create a `SignUpForm` component with username, email, password and confirm password fields.
-   Wire `onSubmit` handlers on both forms to `console.log` the field values.
-   Use `useState` to manage each field's value in both components.

### Out of Scope

-   Real authentication or API calls.
-   Input validation or error messages.
-   Routing after form submission.
-   Unit tests for the new components (deferred to a follow-up).

------------------------------------------------------------------------

## 4. Requirements

### Functional Requirements

  ID       Requirement                                                                                          Priority
  -------- ---------------------------------------------------------------------------------------------------- ----------
  FR-001   A `LoginForm` component accepts no required props and renders a username and password field.        High
  FR-002   A `SignUpForm` component accepts no required props and renders a username, email, password and confirm password field.                                                                                              High
  FR-003   Each field is controlled via `useState`; its value updates on every keystroke.                      High
  FR-004   Submitting either form calls `console.log` with the current username and password values.           High
  FR-005   The login page (`/login`) uses `LoginForm` instead of inline form markup.                           High
  FR-006   The sign-up page (`/signup`) uses `SignUpForm`.                                                     High
  FR-007   Default form submission (page reload) is prevented on submit.                                       High

### Non-Functional Requirements

  ID        Requirement                                                       Metric
  --------- ----------------------------------------------------------------- ------------------------------
  NFR-001   Components must be TypeScript with proper prop and event types.   No TypeScript errors on build.
  NFR-002   Existing page visual appearance must not change.                  Manual visual check passes.

------------------------------------------------------------------------

## 5. Testing Strategy

### Unit Tests

Not in scope for this iteration.

### Harness / Validation Rules

-   Run `npm run build` — must complete with no errors.
-   Run `npm run lint` — must pass with no new warnings.
-   Open `/login` in the browser, fill the form, and submit — verify `{ username, password }` appears in the console.
-   Open `/signup` in the browser, fill the form, and submit — verify `{ username, password }` appears in the console.

------------------------------------------------------------------------

## 6. Open Questions

-   Should `LoginForm` and `SignUpForm` live under `components/auth/` or a flat `components/` directory? components/auth/ directory
-   Should the components accept an `onSubmit` callback prop instead of hard-coding `console.log`, to make future auth wiring easier? Yes.

------------------------------------------------------------------------

# Instructions for Claude

When filling this specification: - Be explicit and avoid assumptions. -
Separate facts from decisions. - Mark unknowns clearly. - Prefer
measurable requirements. - Include examples where ambiguity exists. -
Keep implementation details separate from requirements unless required.
