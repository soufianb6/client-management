# Project Progress

## Phase 0 — Foundation ✅
- Next.js + TS + Tailwind
- Prisma + SQLite
- DB migration successful
- Server reads DB

## Phase 1 — Auth ⏭
- Register
- Login
- Session
- Protected dashboard
Learning path: Next.js + TypeScript + Prisma (learn by building)

## Status:
- Phase 0 complete
- Next.js App Router + TypeScript + Tailwind
- Prisma v6 with SQLite
- Migrations applied
- Prisma client works
- Home page reads DB: "Clients in DB: 0"

## Mental model:
- Prisma is the bridge between Next.js (server) and the database
- Security-first: DB never touched from browser

## Next phase:
- Phase 1: Authentication (slow, simple, security-first)

User → Login
→ Session created
→ Dashboard (server-protected)
→ Clients fetched (scoped to user)
→ Form submitted
→ Server Action runs (auth + role check)
→ Prisma writes to DB
→ Page revalidated
→ UI updates

