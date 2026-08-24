# Booking System

A production-oriented appointment booking monorepo built with React, Express, TypeScript, PostgreSQL, and Prisma.

## Current milestone

The repository currently contains the monorepo scaffold, local PostgreSQL service, shared TypeScript package, API and web entry points, and the initial Prisma data model. The availability engine and concurrency-safe booking endpoint are the next milestone after schema review.

## Structure

```text
apps/web       React + Vite customer and admin application
apps/api       Express REST API
packages/db    Prisma schema and shared database client
packages/shared Shared validation schemas and TypeScript types
design-system  Persisted product-wide UI/UX direction
```

## Local setup

1. Copy `.env.example` to `.env` and replace development secrets.
2. Run `npm install`.
3. Start PostgreSQL with `docker compose up -d postgres`.
4. Generate the Prisma client with `npm run db:generate`.
5. Create the first migration with `npm run db:migrate -- --name init`.
6. Start the applications with `npm run dev`.

The web app defaults to `http://localhost:5173`; the API defaults to `http://localhost:3000` and exposes `GET /health`.

## Data integrity notes

- Monetary values use integer cents and ISO 4217 currency codes.
- Appointment instants and ranges use PostgreSQL `timestamptz`; the booking also snapshots the business IANA timezone used at creation.
- `blockedStartsAt` and `blockedEndsAt` include service buffers and are intended for the exclusion constraint added in the booking-engine migration. Prisma cannot express PostgreSQL range exclusion constraints directly.
- Stripe webhook event IDs are primary keys, making webhook processing idempotent.
- Cancellation and waitlist claim tokens are stored only as hashes.
- Tenant-owned records carry a business relation to keep authorization queries explicit.
