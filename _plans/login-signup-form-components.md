# Plan: Login and Sign Up Form Components

## Context

The login page has all its form markup written inline inside the page file, and the signup page is a minimal stub with no form at all. This plan extracts the login form into a reusable `LoginForm` component, builds a matching `SignUpForm` component, and wires both into their respective pages. Components accept an optional `onSubmit` callback; the pages pass a `console.log` handler as the stub implementation.

---

## Files to Create

### `components/auth/LoginForm.tsx`
- `"use client"` directive required (useState).
- Props: `onSubmit?: (data: { username: string; password: string }) => void`
- State: `username` and `password` via `useState<string>('')`.
- Renders the form card that currently lives inline in the login page — the `<div>` with the radial-gradient background, `h2.form-title`, two icon-prefixed inputs, and the Login / Sign up button pair.
- On submit: calls `e.preventDefault()` then `onSubmit?.({ username, password })`.
- Preserve all existing Tailwind classes exactly (no visual change).
- Icons from `lucide-react`: `User`, `Lock`.

### `components/auth/SignUpForm.tsx`
- `"use client"` directive required.
- Props: `onSubmit?: (data: { username: string; email: string; password: string; confirmPassword: string }) => void`
- State: `username`, `email`, `password`, `confirmPassword` via `useState<string>('')`.
- Renders a form card styled identically to `LoginForm` (same radial-gradient container, same input/icon pattern).
- Four fields in order: Username (`User` icon), Email (`Mail` icon), Password (`Lock` icon), Confirm Password (`Lock` icon).
- Single "Sign up" submit button.
- On submit: calls `e.preventDefault()` then `onSubmit?.({ username, email, password, confirmPassword })`.

---

## Files to Modify

### `app/(public)/login/page.tsx`
- Add `"use client"` at the top (page now owns the console.log callback).
- Import `LoginForm` from `@/components/auth/LoginForm`.
- Remove the inline form card `<div>` (lines 31–63 in the current file).
- Replace it with `<LoginForm onSubmit={(data) => console.log(data)} />`.
- The `<aside>` welcome panel and mobile welcome text remain untouched.

### `app/(public)/signup/page.tsx`
- Add `"use client"` at the top.
- Import `SignUpForm` from `@/components/auth/SignUpForm`.
- Replace the stub body with a centered layout using the existing `center-content` and `page-content` layout classes already on the page.
- Pass `onSubmit={(data) => console.log(data)}` to `SignUpForm`.

---

## Verification

1. `npm run build` — must complete with zero TypeScript and build errors.
2. `npm run lint` — must pass with no new warnings.
3. Open `/login`: fill Username + Password, click Login → `{ username, password }` logged to console. Visual layout must match current appearance exactly.
4. Open `/signup`: fill all four fields, submit → `{ username, email, password, confirmPassword }` logged to console.
