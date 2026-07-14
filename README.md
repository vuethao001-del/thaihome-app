# ThaiHome

ThaiHome is a production-oriented real-estate marketplace built with React 19, Vite, TypeScript, Firebase, and Stripe Checkout.

## Included

- Responsive public website: homepage, collection search, property detail, saved-home interactions, owner contact entry point
- Customer, owner, and admin dashboard shells with role-specific navigation
- Typed Firestore property adapter with pagination-ready query boundaries and local development fallback
- Firebase Auth service for email/password, Google sign-in, email verification, and password reset
- Firebase Storage / Firestore security rules and optimized indexes
- Owner listing creation flow with draft/publish-ready media step
- Stripe Checkout service boundary that keeps the live secret key server-side
- Firebase Hosting SPA rewrites and environment configuration template

## Local setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

Fill the Firebase values in `.env.local`, enable Email/Password and Google providers, deploy `firestore.rules`, `storage.rules`, and `firestore.indexes.json`, then configure the server endpoint used by `src/lib/stripe.ts`.

The Stripe endpoint must create a live Checkout Session and expose a verified webhook that handles `checkout.session.completed`, `invoice.payment_failed`, and subscription expiry before writing to `subscriptions`, `payments`, and `notifications` in Firestore. The client deliberately does not contain a Stripe secret key.

## Production build

```bash
npm run build
firebase deploy
```
