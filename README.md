# Reddit Vibe Clone (MVP)

Minimal fullstack Reddit-style clone built with Next.js, Prisma, and JWT auth.

## Setup
1. Copy `.env.example` to `.env` and update values.
2. Install dependencies:
   - `npm install`
3. Run Prisma:
   - `npm run prisma:generate`
   - `npm run prisma:migrate`
4. Start the dev server:
   - `npm run dev`

## Docker (app + Postgres)
1. Ensure Docker Desktop is running.
2. Build and run:
   - `docker compose up --build`
3. App runs at `http://localhost:3000`

This will:
- Start Postgres
- Run Prisma generate + migrate
- Start Next.js dev server

## API Endpoints
Auth:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Core:
- `GET /api/subreddits`
- `POST /api/subreddits`
- `GET /api/posts`
- `POST /api/posts`

## Docs
- `docs/ARCHITECTURE.md`
- `docs/PLAN.md`
