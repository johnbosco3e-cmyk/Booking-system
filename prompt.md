# Codex Prompt: Build a Professional Booking System

## Project Overview
Build a full-stack, production-ready **appointment booking system** (similar to Calendly/Booksy/Fresha) that lets businesses manage services, staff, and availability, and lets customers book appointments online in real time.

## Tech Stack
- **Frontend:** React (Vite) + TypeScript + Tailwind CSS
- **Backend:** Node.js + Express (or Fastify) + TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Auth:** JWT-based auth with role support (admin, staff, customer)
- **Payments:** Stripe (deposits + full payment)
- **Notifications:** Email via Resend/SendGrid, SMS via Twilio (stub if no API key provided)
- **Deployment target:** Docker Compose for local dev (Postgres + API + web)

## Core Data Model
Design and implement a Prisma schema with these entities (adjust field names/relations as needed for correctness):
- **Business** (name, timezone, branding, settings)
- **Location** (belongs to Business, optional if single-location)
- **Service** (name, duration, price, buffer time before/after, category)
- **Staff/Resource** (name, role, assigned services, working hours, exceptions/time off)
- **Availability Rule** (recurring weekly hours per staff/resource, blackout dates, holidays)
- **Booking** (customer, service, staff, location, start/end time in UTC + business timezone, status: pending/confirmed/cancelled/completed/no-show, payment status)
- **Customer** (name, email, phone, notes, booking history)
- **Payment** (linked to booking, amount, deposit vs full, Stripe payment intent ID, refund status)
- **Notification Log** (type, recipient, status, sent_at)
- **Waitlist Entry** (service, preferred time window, customer, notified flag)

## Required Features

### 1. Booking Flow (Customer-Facing)
- Public booking page per business (and optionally per staff member)
- Service selection → staff/resource selection (or "any available") → real-time calendar showing only genuinely open slots (accounting for existing bookings, buffers, working hours, blackout dates)
- Slot locking: prevent two customers from booking the same slot simultaneously (use a DB transaction with a unique constraint or row lock — this is critical, test it explicitly with concurrent requests)
- Guest checkout (name/email/phone) with optional account creation
- Booking summary + confirmation screen
- Automatic timezone conversion — show times in the customer's local timezone, store in UTC
- Cancellation/reschedule page accessible via secure link in confirmation email, respecting a configurable cancellation deadline (e.g., no free cancellation within 24h)

### 2. Admin Dashboard (Business Owner/Staff)
- Login (JWT auth, role-based: owner, staff, read-only)
- Calendar view (day/week/month) of all bookings, filterable by staff/service/location
- Manual booking creation/editing on behalf of a customer
- Staff management: working hours, time off, service assignments
- Service management: CRUD for services, pricing, duration, buffers
- Settings: business hours, timezone, cancellation policy, deposit requirements, branding (logo, color)
- Basic analytics: bookings per week, no-show rate, revenue, busiest times

### 3. Payments
- Stripe integration: charge a deposit or full amount at booking time (configurable per service)
- Webhook handler for payment confirmation, updating booking status
- Refund flow tied to cancellation policy (full refund if cancelled before deadline, partial/none if after)
- Handle payment failures gracefully (booking stays "pending" until payment confirms, auto-expire unpaid pending bookings after N minutes)

### 4. Notifications
- Email confirmation immediately after booking (include .ics calendar attachment)
- Reminder emails/SMS at configurable intervals before appointment (e.g., 24h and 1h)
- Cancellation/reschedule confirmation emails
- Admin notification when a new booking comes in
- Stub/mock the actual SMS/email send if no API keys are configured, but build the full pipeline (queue, retry, log) so it's a one-line swap to go live

### 5. Waitlist
- If a slot is fully booked, allow customer to join a waitlist for a date/time range
- When a cancellation frees up a matching slot, auto-notify the next person on the waitlist (email with a time-limited claim link)

### 6. Reliability & Data Integrity
- No double-booking under concurrent load — write an automated test that fires simultaneous booking requests for the same slot and asserts only one succeeds
- All times stored in UTC, converted for display only
- Idempotent webhook handling for Stripe events
- Input validation on all API routes (use Zod)
- Rate limiting on public booking endpoints

## API Design
Build a REST API (or tRPC if you prefer type-safety end-to-end) with clear routes for:
- `GET /businesses/:slug/availability` — returns open slots given service + staff + date range
- `POST /bookings` — create booking (with slot-locking logic)
- `PATCH /bookings/:id` — reschedule/cancel
- `POST /webhooks/stripe` — payment events
- Admin CRUD routes for services, staff, availability rules, settings
- All routes documented with request/response shapes (OpenAPI spec or at minimum inline TS types)

## Project Structure
Set this up as a monorepo:
```
/apps
  /web        -> React frontend (customer booking UI + admin dashboard)
  /api        -> Express/Fastify backend
/packages
  /db         -> Prisma schema + client
  /shared     -> shared TS types/validation schemas
docker-compose.yml
```

## Deliverables & Order of Work
1. Scaffold the monorepo, Docker Compose (Postgres), and Prisma schema. Run migrations.
2. Build the backend availability engine and booking creation endpoint first, with the concurrency test — this is the riskiest part, get it right before building UI on top of it.
3. Build admin auth + core CRUD (services, staff, availability rules).
4. Build the public booking flow UI.
5. Build the admin dashboard calendar + management screens.
6. Integrate Stripe (test mode) for deposits/payments.
7. Wire up notifications (email/SMS, using mocked providers if keys aren't set).
8. Build the waitlist feature.
9. Write README with setup instructions, environment variables needed, and how to run tests.

## Non-Negotiables
- TypeScript throughout, strict mode on
- All money handled in integer cents, never floats
- All times stored/compared in UTC
- Automated test coverage for: slot availability calculation, double-booking prevention, cancellation policy/refund logic
- Environment variables for all secrets (Stripe keys, DB URL, JWT secret, email/SMS provider keys) — never hardcoded
- .env.example file listing every required variable

Start by scaffolding the project structure and Prisma schema, show me the schema for review, then proceed to the availability/booking engine.